import { useEffect, useMemo, useState } from 'react';
import { fetchProjects } from '../api/services';
import { EmptyState } from '../components/EmptyState';
import { formatCurrency, formatCycle } from '../lib/format';
import type { TestingProject } from '../types';

interface ProjectListPageProps {
  onOpenProject: (projectId: string) => void;
}

export function ProjectListPage({ onOpenProject }: ProjectListPageProps) {
  const [projects, setProjects] = useState<TestingProject[]>([]);
  const [category, setCategory] = useState('全部分类');
  const [keyword, setKeyword] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchProjects()
      .then((data) => {
        if (mounted) setProjects(data);
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(
    () => ['全部分类', ...Array.from(new Set(projects.map((item) => item.category)))],
    [projects],
  );

  const filteredProjects = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();
    return projects.filter((project) => {
      const matchCategory = category === '全部分类' || project.category === category;
      const matchKeyword = !normalizedKeyword || project.name.toLowerCase().includes(normalizedKeyword);
      return matchCategory && matchKeyword;
    });
  }, [category, keyword, projects]);

  const groupedProjects = useMemo(() => {
    return filteredProjects.reduce<Record<string, TestingProject[]>>((groups, project) => {
      groups[project.category] = groups[project.category] ?? [];
      groups[project.category].push(project);
      return groups;
    }, {});
  }, [filteredProjects]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-brand">Project List</p>
          <h1 className="mt-1 text-2xl font-semibold text-ink">检测项目列表</h1>
          <p className="mt-2 text-sm text-steel">按分类筛选项目，进入详情后选择规格并提交检测需求。</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-[180px_260px]">
          <select className="input" value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <input
            className="input"
            placeholder="搜索项目名称"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
        </div>
      </div>

      {isLoading && <p className="py-12 text-sm text-steel">正在加载检测项目...</p>}

      {!isLoading && filteredProjects.length === 0 && (
        <div className="mt-8">
          <EmptyState title="未找到匹配项目" description="请调整分类或搜索关键词后再试。" />
        </div>
      )}

      <div className="mt-7 space-y-9">
        {Object.entries(groupedProjects).map(([groupName, groupItems]) => (
          <section key={groupName}>
            <div className="mb-4 flex items-center gap-3">
              <h2 className="text-lg font-semibold text-ink">{groupName}</h2>
              <span className="rounded-full bg-[#e7f3f1] px-3 py-1 text-xs font-medium text-brand">
                {groupItems.length} 项
              </span>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {groupItems.map((project) => (
                <article key={project.id} className="rounded-md border border-line bg-white p-5 shadow-sm">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-medium text-brand">{project.category}</p>
                      <h3 className="mt-2 text-lg font-semibold text-ink">{project.name}</h3>
                      <p className="mt-3 text-sm leading-6 text-steel">{project.description}</p>
                    </div>
                    <button className="btn-primary shrink-0" type="button" onClick={() => onOpenProject(project.id)}>
                      进入下单
                    </button>
                  </div>
                  <dl className="mt-5 grid gap-3 border-t border-line pt-4 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-steel">基础价格</dt>
                      <dd className="mt-1 font-semibold text-ink">{formatCurrency(project.base_price)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-steel">检测周期</dt>
                      <dd className="mt-1 font-semibold text-ink">{formatCycle(project.cycle_days)}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
