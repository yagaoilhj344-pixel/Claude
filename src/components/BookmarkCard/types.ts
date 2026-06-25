/**
 * BookmarkCard 组件的 Props 类型定义
 */

export interface BookmarkCardProps {
  /** 书签标题 */
  title: string;
  /** 书签链接地址 */
  url: string;
  /** 书签描述 */
  description?: string;
  /** 标签列表 */
  tags?: string[];
  /** 点击卡片时的回调函数 */
  onClick?: () => void;
}