import { useState, useEffect } from 'react';

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  aboutStory: string;
  aboutQuote: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  stats: Array<{ label: string; value: string }>;
  products: Array<{
    id: number;
    title: string;
    description: string;
    category: string;
    views: string;
    likes: string;
    thumbnail: string;
  }>;
}

const defaultContent: SiteContent = {
  heroTitle: '青格历史',
  heroSubtitle: 'Qinglish',
  heroDescription: '工科背景的历史传播者，用现代视角解读古老文明。通过《从头话青海》等系列作品，搭建观众与历史的情感桥梁，让每个人都能在历史中找到属于自己的故事。',
  aboutStory: '贾宸宇，一位有着12年工程经验的"工科男"，在2021年做出了人生的重要决定——辞去深圳的工作，回到家乡青海，开始了历史科普视频的创作之路。',
  aboutQuote: '"视频博主讲历史，要主动代入、多维解析，关注那些沧海桑田变化中沉淀下来的东西。只有当观众对人物的喜怒哀乐感同身受时，历史才真正与普通人建立起联结。"',
  contactEmail: 'contact@qinglish.com',
  contactPhone: '+86 138-0000-0000',
  contactAddress: '青海省西宁市城西区',
  stats: [
    { label: '精品视频', value: '100+' },
    { label: '粉丝数量', value: '10万+' },
    { label: '累计时长', value: '500小时+' }
  ],
  products: [
    {
      id: 1,
      title: '从头话青海 第一季',
      description: '深度探索青海历史文化，展现文明交融的独特魅力',
      category: 'series',
      views: '50万+',
      likes: '2.3万',
      thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop'
    },
    {
      id: 2,
      title: '你所不知道的青海',
      description: '揭秘青海鲜为人知的历史故事和文化瑰宝',
      category: 'video',
      views: '30万+',
      likes: '1.8万',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop'
    },
    {
      id: 3,
      title: '丝绸之路上的青海',
      description: '深度解析青海在古代丝绸之路中的重要地位',
      category: 'article',
      views: '15万+',
      likes: '9.2千',
      thumbnail: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=450&fit=crop'
    }
  ]
};

export const useSiteContent = () => {
  const [content, setContent] = useState<SiteContent>(defaultContent);

  useEffect(() => {
    // 从localStorage读取保存的内容
    const savedContent = localStorage.getItem('qinglish-site-content');
    if (savedContent) {
      try {
        setContent(JSON.parse(savedContent));
      } catch (error) {
        console.error('Failed to parse saved content:', error);
      }
    }
  }, []);

  const updateContent = (newContent: Partial<SiteContent>) => {
    const updatedContent = { ...content, ...newContent };
    setContent(updatedContent);
    // 保存到localStorage
    localStorage.setItem('qinglish-site-content', JSON.stringify(updatedContent));
  };

  const resetContent = () => {
    setContent(defaultContent);
    localStorage.removeItem('qinglish-site-content');
  };

  return {
    content,
    updateContent,
    resetContent
  };
};
