import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import { fetchProject, submitOrder } from '../api/services';
import { formatCurrency, formatCycle } from '../lib/format';
import { useAuthStore } from '../store/authStore';
import type { OrderPayload, SampleInput, TestingProject } from '../types';

interface ProjectDetailPageProps {
  projectId: string;
  onBack: () => void;
}

const createSample = (): SampleInput => ({
  id: crypto.randomUUID(),
  sample_name: '',
  quantity: 1,
  description: '',
});

const createFileUrl = (file: File) => `mock://attachments/${Date.now()}-${encodeURIComponent(file.name)}`;

export function ProjectDetailPage({ projectId, onBack }: ProjectDetailPageProps) {
  const customer = useAuthStore((state) => state.customer);
  const [project, setProject] = useState<TestingProject | null>(null);
  const [selectedSpecId, setSelectedSpecId] = useState('');
  const [samples, setSamples] = useState<SampleInput[]>([createSample()]);
  const [attachments, setAttachments] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    fetchProject(projectId)
      .then((data) => {
        if (!mounted) return;
        setProject(data);
        setSelectedSpecId(data.specs[0]?.id ?? '');
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [projectId]);

  const selectedSpec = project?.specs.find((spec) => spec.id === selectedSpecId) ?? null;
  const calculatedPrice = project && selectedSpec ? project.base_price * selectedSpec.price_multiplier : 0;
  const calculatedCycle = project && selectedSpec ? project.cycle_days * selectedSpec.cycle_modifier : 0;

  const validSamples = useMemo(
    () =>
      samples
        .filter((sample) => sample.sample_name.trim() && sample.quantity > 0)
        .map((sample) => ({
          name: sample.sample_name.trim(),
          quantity: sample.quantity,
          description: sample.description.trim() || undefined,
        })),
    [samples],
  );

  const updateSample = (id: string, field: keyof SampleInput, value: string | number) => {
    setSamples((current) => current.map((sample) => (sample.id === id ? { ...sample, [field]: value } : sample)));
  };

  const removeSample = (id: string) => {
    setSamples((current) => (current.length === 1 ? current : current.filter((sample) => sample.id !== id)));
  };

  const handleFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    setAttachments((current) => [...current, ...files.map(createFileUrl)]);
    event.target.value = '';
  };

  const removeAttachment = (fileUrl: string) => {
    setAttachments((current) => current.filter((item) => item !== fileUrl));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSubmitResult('');

    if (!customer || !project || !selectedSpec) return;
    if (validSamples.length === 0) {
      setError('请至少填写一条有效样品信息。');
      return;
    }

    const payload: OrderPayload = {
      customer_id: customer.id,
      items: [
        {
          project_id: project.id,
          spec: selectedSpec.id,
          price: Math.round(calculatedPrice),
          cycle_days: Math.max(1, Math.ceil(calculatedCycle)),
        },
      ],
      samples: validSamples,
      attachments,
    };

    setIsSubmitting(true);
    try {
      const response = await submitOrder(payload);
      setSubmitResult(`订单 ${response.order_id} 已提交`);
    } catch {
      setError('订单提交失败，请稍后重试。');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <p className="py-12 text-sm text-steel">正在加载项目详情...</p>;
  }

  if (!project) {
    return (
      <div className="rounded-md border border-line bg-white p-6">
        <p className="text-sm text-steel">项目不存在或已下架。</p>
        <button className="btn-secondary mt-4" type="button" onClick={onBack}>
          返回项目列表
        </button>
      </div>
    );
  }

  return (
    <div>
      <button className="btn-secondary" type="button" onClick={onBack}>
        返回项目列表
      </button>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_360px]">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <section className="rounded-md border border-line bg-white p-6">
            <p className="text-sm font-medium text-brand">{project.category}</p>
            <h1 className="mt-2 text-2xl font-semibold text-ink">{project.name}</h1>
            <p className="mt-4 text-sm leading-7 text-steel">{project.description}</p>
            <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-steel">基础价格</dt>
                <dd className="mt-1 text-lg font-semibold">{formatCurrency(project.base_price)}</dd>
              </div>
              <div>
                <dt className="text-xs text-steel">检测周期</dt>
                <dd className="mt-1 text-lg font-semibold">{formatCycle(project.cycle_days)}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-md border border-line bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-ink">规格选择</h2>
                <p className="mt-1 text-sm text-steel">不同规格会影响最终价格与检测周期。</p>
              </div>
              <span className="rounded-full bg-[#fff7ed] px-3 py-1 text-xs font-medium text-notice">必选</span>
            </div>

            <div className="mt-5 grid gap-3">
              {project.specs.map((spec) => (
                <label
                  key={spec.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 ${
                    selectedSpecId === spec.id ? 'border-brand bg-[#edf8f6]' : 'border-line bg-white'
                  }`}
                >
                  <input
                    className="mt-1 h-4 w-4 accent-brand"
                    type="radio"
                    name="spec"
                    value={spec.id}
                    checked={selectedSpecId === spec.id}
                    onChange={(event) => setSelectedSpecId(event.target.value)}
                    required
                  />
                  <span className="flex-1">
                    <span className="block font-medium text-ink">{spec.spec_name}</span>
                    <span className="mt-1 block text-sm text-steel">
                      价格系数 {spec.price_multiplier}，周期调整 {spec.cycle_modifier}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-md border border-line bg-white p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-ink">样品信息</h2>
                <p className="mt-1 text-sm text-steel">可添加多条样品记录。</p>
              </div>
              <button className="btn-secondary" type="button" onClick={() => setSamples((current) => [...current, createSample()])}>
                添加样品
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {samples.map((sample, index) => (
                <div key={sample.id} className="rounded-md border border-line bg-[#fbfcfd] p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-medium text-ink">样品 {index + 1}</h3>
                    <button className="text-sm font-medium text-red-600 disabled:text-steel" type="button" onClick={() => removeSample(sample.id)} disabled={samples.length === 1}>
                      删除
                    </button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-[1fr_140px]">
                    <label className="block text-sm font-medium text-ink">
                      sample_name
                      <input
                        className="input mt-2"
                        value={sample.sample_name}
                        onChange={(event) => updateSample(sample.id, 'sample_name', event.target.value)}
                        required={index === 0}
                      />
                    </label>
                    <label className="block text-sm font-medium text-ink">
                      quantity
                      <input
                        className="input mt-2"
                        type="number"
                        min={1}
                        value={sample.quantity}
                        onChange={(event) => updateSample(sample.id, 'quantity', Number(event.target.value))}
                        required={index === 0}
                      />
                    </label>
                  </div>
                  <label className="mt-4 block text-sm font-medium text-ink">
                    description
                    <textarea
                      className="input mt-2 min-h-24 resize-y"
                      value={sample.description}
                      onChange={(event) => updateSample(sample.id, 'description', event.target.value)}
                      placeholder="样品来源、批次、保存条件等"
                    />
                  </label>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-md border border-line bg-white p-6">
            <h2 className="text-lg font-semibold text-ink">附件上传</h2>
            <p className="mt-1 text-sm text-steel">支持 PDF / 图片，可多文件上传，当前以 mock fileUrl 保存。</p>
            <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-line bg-[#fbfcfd] px-5 py-8 text-center">
              <span className="font-medium text-ink">选择附件文件</span>
              <span className="mt-1 text-sm text-steel">PDF、PNG、JPG、JPEG</span>
              <input
                className="sr-only"
                type="file"
                multiple
                accept="application/pdf,image/png,image/jpeg"
                onChange={handleFiles}
              />
            </label>

            {attachments.length > 0 && (
              <ul className="mt-4 space-y-2">
                {attachments.map((fileUrl) => (
                  <li key={fileUrl} className="flex items-center justify-between gap-3 rounded-md border border-line px-3 py-2 text-sm">
                    <span className="truncate text-steel">{fileUrl}</span>
                    <button className="font-medium text-red-600" type="button" onClick={() => removeAttachment(fileUrl)}>
                      移除
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {error && <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          {submitResult && <p className="rounded-md bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{submitResult}</p>}

          <button className="btn-primary w-full sm:w-auto" type="submit" disabled={isSubmitting}>
            {isSubmitting ? '提交中...' : '提交检测订单'}
          </button>
        </form>

        <aside className="h-fit rounded-md border border-line bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold text-ink">费用与周期确认</h2>
          <dl className="mt-5 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-sm text-steel">选择规格</dt>
              <dd className="text-right text-sm font-medium text-ink">{selectedSpec?.spec_name ?? '-'}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-sm text-steel">最终价格</dt>
              <dd className="text-xl font-semibold text-ink">{formatCurrency(Math.round(calculatedPrice))}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-sm text-steel">最终周期</dt>
              <dd className="text-xl font-semibold text-ink">{formatCycle(calculatedCycle)}</dd>
            </div>
          </dl>
          <div className="mt-6 rounded-md bg-[#f5f7fa] p-4 text-sm leading-6 text-steel">
            最终价格 = base_price × price_multiplier。最终周期 = cycle_days × cycle_modifier，并向上取整为工作日。
          </div>
        </aside>
      </div>
    </div>
  );
}
