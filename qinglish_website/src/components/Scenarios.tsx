import React from 'react';
import { motion } from 'framer-motion';
import { School, Users, Briefcase, Home, Globe, BookOpen, Target, Lightbulb, ChevronRight } from 'lucide-react';

const Scenarios = () => {
  const scenarios = [
    {
      icon: School,
      title: '教育教学',
      description: '为学生提供生动有趣的历史学习材料，激发学习兴趣',
      color: 'from-blue-500 to-cyan-500',
      features: ['课堂教学辅助', '学生自主学习', '教师备课资源'],
      target: '中小学师生',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop'
    },
    {
      icon: Users,
      title: '文化爱好者',
      description: '满足历史爱好者的求知欲，深入了解历史文化内涵',
      color: 'from-purple-500 to-pink-500',
      features: ['深度历史解读', '文化交流平台', '社群互动讨论'],
      target: '历史文化爱好者',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop'
    },
    {
      icon: Briefcase,
      title: '企业培训',
      description: '为企业提供历史文化培训，增强员工文化素养',
      color: 'from-green-500 to-emerald-500',
      features: ['企业文化建设', '团队凝聚力', '历史智慧借鉴'],
      target: '企事业单位',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop'
    },
    {
      icon: Home,
      title: '家庭亲子',
      description: '促进家庭成员间的历史文化交流，增进亲子关系',
      color: 'from-orange-500 to-red-500',
      features: ['亲子共学', '家庭教育', '文化传承'],
      target: '家庭用户',
      image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&h=400&fit=crop'
    }
  ];

  const useCases = [
    {
      title: '学校历史课堂',
      scenario: '某中学历史老师在课堂上播放《从头话青海》系列视频，学生们通过生动的画面和讲解，更好地理解了青海的历史文化。',
      result: '学生学习兴趣提升85%，历史成绩平均提高15分',
      quote: '青格历史的视频让枯燥的历史课变得生动有趣，学生们都爱上了历史。'
    },
    {
      title: '企业文化活动',
      scenario: '一家科技公司组织员工观看青格历史的作品，开展历史文化主题活动，增强团队凝聚力和文化认同。',
      result: '员工参与度达92%，团队协作效率显著提升',
      quote: '通过学习历史，我们更好地理解了文化传承的重要性，这对企业发展很有启发。'
    },
    {
      title: '社区文化活动',
      scenario: '社区文化中心邀请青格历史团队举办线下讲座，居民们积极参与，共同探讨本地历史文化。',
      result: '吸引了200多名居民参与，成为社区最受欢迎的活动',
      quote: '这样的活动让我们更加了解家乡的历史，增强了文化自信。'
    }
  ];

  const benefits = [
    {
      icon: Target,
      title: '精准定位',
      description: '针对不同用户群体提供定制化的内容和服务'
    },
    {
      icon: Lightbulb,
      title: '创新形式',
      description: '运用现代技术手段，让历史学习更加高效有趣'
    },
    {
      icon: Globe,
      title: '广泛覆盖',
      description: '线上线下相结合，扩大文化传播的影响力'
    },
    {
      icon: BookOpen,
      title: '深度内容',
      description: '专业团队精心制作，确保内容的权威性和准确性'
    }
  ];

  return (
    <section id="scenarios" className="py-20 relative overflow-hidden">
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
            应用<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">场景</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            多元化的应用场景，让历史文化走进生活的方方面面
          </p>
        </motion.div>

        {/* Main Scenarios Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {scenarios.map((scenario, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="group"
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300">
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={scenario.image}
                    alt={scenario.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-4 left-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${scenario.color} rounded-xl flex items-center justify-center`}>
                      <scenario.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Target Badge */}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-white text-sm">{scenario.target}</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">{scenario.title}</h3>
                  <p className="text-gray-300 mb-4">{scenario.description}</p>
                  
                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {scenario.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <ChevronRight className="w-4 h-4 text-purple-400" />
                        <span className="text-gray-400 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button className={`w-full py-3 bg-gradient-to-r ${scenario.color} text-white font-medium rounded-xl hover:opacity-90 transition-opacity duration-300`}>
                    了解更多
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Use Cases Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">成功案例</h3>
          
          <div className="space-y-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-4">
                    <h4 className="text-2xl font-bold text-white">{useCase.title}</h4>
                    <p className="text-gray-300 leading-relaxed">{useCase.scenario}</p>
                    
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-purple-400 font-medium mb-2">成果：</p>
                      <p className="text-white">{useCase.result}</p>
                    </div>
                  </div>
                  
                  <div className="bg-white/5 rounded-xl p-6 flex flex-col justify-center">
                    <blockquote className="text-gray-300 italic leading-relaxed">
                      "{useCase.quote}"
                    </blockquote>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">核心优势</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">{benefit.title}</h4>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
            <h3 className="text-3xl font-bold text-white mb-4">
              开始你的历史探索之旅
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              无论你是教育工作者、文化爱好者还是企业用户，我们都能为你提供最适合的历史文化解决方案
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300">
                立即体验
              </button>
              <button className="px-8 py-3 bg-white/10 backdrop-blur-sm text-white font-medium rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
                联系我们
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Scenarios;
