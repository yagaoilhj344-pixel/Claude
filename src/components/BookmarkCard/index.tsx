/**
 * BookmarkCard 组件
 * 展示单个书签的卡片，显示标题、URL、描述和标签列表
 */

import { BookmarkCardProps } from './types';

export function BookmarkCard({ title, url, description, tags, onClick }: BookmarkCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 cursor-pointer"
    >
      {/* 标题 */}
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>

      {/* URL */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 hover:underline text-sm break-all mb-3 block"
        onClick={(e) => e.stopPropagation()}
      >
        {url}
      </a>

      {/* 描述 */}
      {description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{description}</p>
      )}

      {/* 标签列表 */}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}