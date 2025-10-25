import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, Zap, Shield, Globe, Users, Play, FileText, MessageSquare, TrendingUp, Calendar, Star } from 'lucide-react';

const Features = () => {
  const [activeTab, setActiveTab] = useState('core');

  const coreFeatures = [
    {
      icon: Brain,
      title: '深度历史研究',
      description: '基于大量史料文献，确保内容的准确性和权威性',
      color: 'from-purple-500 to-purple-700'
    },
    {
      icon: Target,
      title: '精准内容定位',
      description: '针对不同平台特性，定制化内容策略',
      color: 'from-blue-500 to-blue-700'
    },
    {
      icon: Zap,
      title: '创新表现形式',
      description: '运用现代技术和创意手法，让历史生动有趣',
      color: 'from-pink-500 to-pink-700'
    },
    {
      icon: Shield,
      title: '品质保证',
      description: '严格的内容审核流程，确保每一部作品的质量',
      color: 'from-green-500 to-green-700'
    }
  ];

  const platformFeatures = [
    {
      icon: Play,
      platform: 'B站',
      followers: '10万+',
      content: '深度历史科普视频',
      highlight: '《从头话青海》系列'
    },
    {
      icon: MessageSquare,
      platform: '抖音',
      followers: '5万+',
      content: '短视频历史知识',
      highlight: '每日历史趣闻'
    },
    {
      icon: FileText,
      platform: '公众号',
      followers: '3万+',
      content: '深度图文内容',
      highlight: '专题历史文章'
    },
    {
      icon: Users,
      platform: '小红书',
      followers: '2万+',
      content: '生活方式历史',
      highlight: '历史文化旅行'
    }
  ];

  const advantages = [
    {
      icon: Globe,
      title: '全球化视野',
      description: '从青海看世界，从世界看青海，展现文明的交流互鉴'
    },
    {
      icon: TrendingUp,
      title: '持续成长',
      description: '不断学习和改进，内容质量和影响力稳步提升'
    },
    {
      icon: Calendar,
      title: '定期更新',
      description: '保持稳定的更新频率，让观众总有新内容可看'
    },
    {
      icon: Star,
      title: '优质口碑',
      description: '观众好评如潮，建立良好的品牌形象'
    }
  ];

  const tabs = [
    { id: 'core', label: '核心功能' },
    { id: 'platform', label: '平台矩阵' },
    { id: 'advantage', label: '竞争优势' }
  ];

  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/10 via-purple-900/10 to-pink-900/10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            产品<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">功能</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            全方位的历史文化传播解决方案，打造沉浸式的学习体验
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/5 backdrop-blur-sm rounded-full p-1 border border-white/10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Core Features */}
        {activeTab === 'core' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {coreFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity duration-300" />
                <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
                  <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Platform Features */}
        {activeTab === 'platform' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {platformFeatures.map((platform, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <platform.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{platform.platform}</h3>
                      <p className="text-purple-400 font-medium">{platform.followers} 粉丝</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">主要内容</p>
                    <p className="text-white font-medium">{platform.content}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-1">代表作品</p>
                    <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-medium">
                      {platform.highlight}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Competitive Advantages */}
        {activeTab === 'advantage' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {advantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="flex items-center space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <advantage.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-white mb-2">{advantage.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{advantage.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Feature Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-20 bg-gradient-to-r from-purple-900/30 to-pink-900/30 backdrop-blur-xl rounded-3xl p-8 lg:p-12 border border-white/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                为什么选择<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">青格历史</span>
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                我们不仅仅是历史的讲述者，更是情感的传递者。通过严谨的研究和创新的表达，
                我们让每一位观众都能在历史中找到共鸣，在故事中获得启发。
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">100+</div>
                  <div className="text-sm text-gray-400">精品内容</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">20万+</div>
                  <div className="text-sm text-gray-400">总粉丝量</div>
                </div>
              </div>
            </div>
            <div className="relative h-64 lg:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl animate-pulse" />
              <div className="relative h-full bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 flex items-center justify-center">
                <div className="text-center">
                  <Star className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                  <p className="text-white text-lg font-medium">观众满意度</p>
                  <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mt-2">
                    98%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
