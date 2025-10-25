import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award, Heart, Book, Video } from 'lucide-react';
import { useSiteContent } from '../hooks/useSiteContent';

const About = () => {
  const { content } = useSiteContent();

  const features = [
    {
      icon: GraduationCap,
      title: '工科背景',
      description: '创始人贾宸宇拥有12年工程经验，以理性思维解读历史'
    },
    {
      icon: MapPin,
      title: '深耕青海',
      description: '专注青海历史文化，展现文明交融的独特魅力'
    },
    {
      icon: Award,
      title: '专业制作',
      description: '精心研究史料，用现代技术呈现历史真相'
    },
    {
      icon: Heart,
      title: '情感共鸣',
      description: '搭建观众与历史的情感桥梁，让历史活起来'
    }
  ];

  const timeline = [
    {
      year: '2021',
      title: '回归故里',
      description: '辞去深圳工作，回到家乡青海开始历史创作之路'
    },
    {
      year: '2021-2022',
      title: '初期探索',
      description: '创作《你所不知道的青海》系列短视频，开启历史科普之旅'
    },
    {
      year: '2022至今',
      title: '深度发展',
      description: '推出《从头话青海》专栏，系统性展示青海历史人文'
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            关于<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">我们</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            我们是一群热爱历史的文化传播者，致力于用现代的方式讲述古老的故事
          </p>
        </motion.div>

        {/* Founder Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-4">创始人的故事</h3>
            <p className="text-gray-300 leading-relaxed">
              {content.aboutStory}
            </p>
            <p className="text-gray-300 leading-relaxed">
              这个转变源于他对故乡深厚文化的热爱。他希望通过自己的努力，让更多人了解青海这片土地上发生过的精彩故事，展现其作为"文明过渡地带"的独特地位。
            </p>
            <blockquote className="border-l-4 border-purple-500 pl-6 italic text-gray-300">
              {content.aboutQuote}
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-96 bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-xl rounded-3xl border border-white/10 p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="w-12 h-12 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">贾宸宇</h4>
                <p className="text-gray-300 mb-4">创始人 & 主创</p>
                <div className="flex justify-center space-x-4">
                  <Book className="w-5 h-5 text-purple-400" />
                  <Video className="w-5 h-5 text-pink-400" />
                  <Heart className="w-5 h-5 text-red-400" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">我们的特色</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">{feature.title}</h4>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">发展历程</h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}
                >
                  <div className="w-1/2 pr-8 text-right">
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 inline-block text-left">
                      <span className="text-purple-400 font-bold text-sm">{item.year}</span>
                      <h4 className="text-xl font-semibold text-white mb-2">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-4 border-slate-900 z-10" />
                  
                  <div className="w-1/2 pl-8" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
