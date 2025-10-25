import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Github, ChevronUp, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerSections = [
    {
      title: '关于我们',
      links: [
        { name: '品牌故事', href: '#about' },
        { name: '团队成员', href: '#about' },
        { name: '发展历程', href: '#about' },
        { name: '联系我们', href: '#contact' }
      ]
    },
    {
      title: '产品服务',
      links: [
        { name: '视频作品', href: '#products' },
        { name: '图文内容', href: '#products' },
        { name: '定制服务', href: '#scenarios' },
        { name: '商业合作', href: '#contact' }
      ]
    },
    {
      title: '快速链接',
      links: [
        { name: 'B站频道', href: '#' },
        { name: '抖音账号', href: '#' },
        { name: '微信公众号', href: '#' },
        { name: '小红书', href: '#' }
      ]
    },
    {
      title: '法律信息',
      links: [
        { name: '隐私政策', href: '#' },
        { name: '使用条款', href: '#' },
        { name: '版权声明', href: '#' },
        { name: '免责声明', href: '#' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
    { icon: Github, label: 'Github', href: '#' }
  ];

  const contactInfo = [
    { icon: Mail, value: 'contact@qinglish.com', href: 'mailto:contact@qinglish.com' },
    { icon: Phone, value: '+86 138-0000-0000', href: 'tel:+8613800000000' },
    { icon: MapPin, value: '青海省西宁市城西区', href: '#' }
  ];

  return (
    <footer className="relative bg-black/50 backdrop-blur-xl border-t border-white/10">
      {/* Back to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -3 }}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-shadow duration-300"
      >
        <ChevronUp className="w-6 h-6" />
      </motion.button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">青</span>
              </div>
              <div>
                <span className="text-white font-bold text-xl">青格历史</span>
                <span className="text-gray-400 text-sm block">Qinglish</span>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              让历史触手可及，用现代视角解读古老文明。我们致力于搭建观众与历史的情感桥梁。
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <info.icon className="w-4 h-4" />
                  <span className="text-sm">{info.value}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={sectionIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 text-sm mb-4 md:mb-0"
          >
            © 2024 青格历史 Qinglish. All rights reserved. Made with{' '}
            <Heart className="w-4 h-4 inline text-red-500 mx-1" />
            in 青海
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center space-x-4"
          >
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 pt-8 border-t border-white/5 text-center"
        >
          <p className="text-gray-500 text-xs">
            本网站所有内容均为原创，未经许可严禁转载。如有合作需求，请联系我们。
          </p>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600" />
    </footer>
  );
};

export default Footer;
