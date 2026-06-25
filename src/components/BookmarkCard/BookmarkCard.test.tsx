/**
 * BookmarkCard 组件测试
 */

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BookmarkCard } from './index';

describe('BookmarkCard', () => {
  it('应该正确渲染基本内容', () => {
    render(
      <BookmarkCard
        title="测试书签"
        url="https://example.com"
        description="这是一个测试描述"
        tags={['React', 'TypeScript']}
      />
    );

    expect(screen.getByText('测试书签')).toBeInTheDocument();
    expect(screen.getByText('https://example.com')).toBeInTheDocument();
    expect(screen.getByText('这是一个测试描述')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
  });

  it('在没有描述和标签时也能正确渲染', () => {
    render(
      <BookmarkCard
        title="简单书签"
        url="https://simple.com"
      />
    );

    expect(screen.getByText('简单书签')).toBeInTheDocument();
    expect(screen.getByText('https://simple.com')).toBeInTheDocument();
  });

  it('应该正确传递 onClick 回调', () => {
    const handleClick = vitest.fn();
    render(
      <BookmarkCard
        title="可点击书签"
        url="https://click.com"
        onClick={handleClick}
      />
    );

    const card = screen.getByText('可点击书签').closest('div');
    card?.click();
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});