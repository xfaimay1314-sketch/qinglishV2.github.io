import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Edit2, X, Plus, Trash2, Upload, Eye, Settings, LogOut, FileText, Video, Image, MessageSquare, BarChart3, Users, TrendingUp } from 'lucide-react';
import { useSiteContent, SiteContent } from '../hooks/useSiteContent';

const AdminDashboard: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [activeSection, setActiveSection] = useState('overview');
  const [editingField, setEditingField] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState('');
  const { content, updateContent } = useSiteContent();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'qinglish2024') {
      setIsLoggedIn(true);
    } else {
      alert('密码错误！');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPassword('');
  };

  const handleEdit = (field: string, currentValue: string) => {
    setEditingField(field);
    setTempValue(currentValue);
  };

  const handleSave = (field: string) => {
    updateContent({ [field]: tempValue });
    setEditingField(null);
    setTempValue('');
  };

  const handleCancel = () => {
    setEditingField(null);
    setTempValue('');
  };

  const handleProductUpdate = (productId: number, field: string, value: string) => {
    const updatedProducts = content.products.map(product =>
      product.id === productId ? { ...product, [field]: value } : product
    );
    updateContent({ products: updatedProducts });
  };

  const handleAddProduct = () => {
    const newProduct = {
      id: Date.now(),
      title: '新作品标题',
      description: '作品描述',
      category: 'video',
      views: '0',
      likes: '0',
      thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop'
    };
    updateContent({ products: [...content.products, newProduct] });
  };

  const handleDeleteProduct = (productId: number) => {
    if (confirm('确定要删除这个作品吗？')) {
      const updatedProducts = content.products.filter(product => product.id !== productId);
      updateContent({ products: updatedProducts });
    }
  };

  const handleStatUpdate = (index: number, value: string) => {
    const updatedStats = [...content.stats];
    updatedStats[index].value = value;
    updateContent({ stats: updatedStats });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Settings className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">管理员登录</h2>
            <p className="text-gray-400">请输入密码以访问后台管理系统</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                密码
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="请输入管理员密码"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
            >
              登录
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <a href="/" className="text-purple-400 hover:text-purple-300 text-sm transition-colors">
              ← 返回网站首页
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  const renderOverview = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
      >
        <div className="flex items-center justify-between mb-4">
          <FileText className="w-8 h-8 text-purple-400" />
          <span className="text-2xl font-bold text-white">{content.products.length}</span>
        </div>
        <h3 className="text-lg font-semibold text-white">作品总数</h3>
        <p className="text-gray-400 text-sm">已发布的作品</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
      >
        <div className="flex items-center justify-between mb-4">
          <Users className="w-8 h-8 text-blue-400" />
          <span className="text-2xl font-bold text-white">20万+</span>
        </div>
        <h3 className="text-lg font-semibold text-white">总粉丝数</h3>
        <p className="text-gray-400 text-sm">全平台累计</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
      >
        <div className="flex items-center justify-between mb-4">
          <TrendingUp className="w-8 h-8 text-green-400" />
          <span className="text-2xl font-bold text-white">98%</span>
        </div>
        <h3 className="text-lg font-semibold text-white">满意度</h3>
        <p className="text-gray-400 text-sm">用户评价</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
      >
        <div className="flex items-center justify-between mb-4">
          <BarChart3 className="w-8 h-8 text-pink-400" />
          <span className="text-2xl font-bold text-white">4.9</span>
        </div>
        <h3 className="text-lg font-semibold text-white">平均评分</h3>
        <p className="text-gray-400 text-sm">作品质量</p>
      </motion.div>
    </div>
  );

  const renderContentEditor = () => (
    <div className="space-y-6">
      <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
        <h3 className="text-xl font-bold text-white mb-6">首页内容编辑</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">主标题</label>
            <div className="flex items-center space-x-2">
              {editingField === 'heroTitle' ? (
                <>
                  <input
                    type="text"
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
                  />
                  <button
                    onClick={() => handleSave('heroTitle')}
                    className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  >
                    <Save className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCancel}
                    className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <div className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white">
                    {content.heroTitle}
                  </div>
                  <button
                    onClick={() => handleEdit('heroTitle', content.heroTitle)}
                    className="p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">副标题</label>
            <div className="flex items-center space-x-2">
              {editingField === 'heroSubtitle' ? (
                <>
                  <input
                    type="text"
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
                  />
                  <button
                    onClick={() => handleSave('heroSubtitle')}
                    className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  >
                    <Save className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCancel}
                    className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <div className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white">
                    {content.heroSubtitle}
                  </div>
                  <button
                    onClick={() => handleEdit('heroSubtitle', content.heroSubtitle)}
                    className="p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">描述文本</label>
            <div className="flex items-start space-x-2">
              {editingField === 'heroDescription' ? (
                <>
                  <textarea
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    rows={3}
                    className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white resize-none"
                  />
                  <div className="flex flex-col space-y-2">
                    <button
                      onClick={() => handleSave('heroDescription')}
                      className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleCancel}
                      className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white">
                    {content.heroDescription}
                  </div>
                  <button
                    onClick={() => handleEdit('heroDescription', content.heroDescription)}
                    className="p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
        <h3 className="text-xl font-bold text-white mb-6">统计数据编辑</h3>
        
        <div className="space-y-4">
          {content.stats.map((stat, index) => (
            <div key={index} className="flex items-center space-x-4">
              <span className="text-gray-300 w-24">{stat.label}</span>
              <input
                type="text"
                value={stat.value}
                onChange={(e) => handleStatUpdate(index, e.target.value)}
                className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
        <h3 className="text-xl font-bold text-white mb-6">联系信息编辑</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">邮箱</label>
            <input
              type="email"
              value={content.contactEmail}
              onChange={(e) => updateContent({ contactEmail: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">电话</label>
            <input
              type="tel"
              value={content.contactPhone}
              onChange={(e) => updateContent({ contactPhone: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">地址</label>
            <input
              type="text"
              value={content.contactAddress}
              onChange={(e) => updateContent({ contactAddress: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderProductManager = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">作品管理</h3>
        <button
          onClick={handleAddProduct}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          <Plus className="w-4 h-4" />
          <span>添加作品</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {content.products.map((product) => (
          <div key={product.id} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1 space-y-3">
                <input
                  type="text"
                  value={product.title}
                  onChange={(e) => handleProductUpdate(product.id, 'title', e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white font-semibold"
                />
                <textarea
                  value={product.description}
                  onChange={(e) => handleProductUpdate(product.id, 'description', e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm resize-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={product.views}
                    onChange={(e) => handleProductUpdate(product.id, 'views', e.target.value)}
                    placeholder="观看量"
                    className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm"
                  />
                  <input
                    type="text"
                    value={product.likes}
                    onChange={(e) => handleProductUpdate(product.id, 'likes', e.target.value)}
                    placeholder="点赞数"
                    className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm"
                  />
                </div>
              </div>
              <button
                onClick={() => handleDeleteProduct(product.id)}
                className="ml-4 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">青</span>
              </div>
              <h1 className="text-xl font-bold text-white">青格历史 - 后台管理</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20"
              >
                <Eye className="w-4 h-4" />
                <span>预览网站</span>
              </a>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                <LogOut className="w-4 h-4" />
                <span>退出</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar and Content */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-black/30 backdrop-blur-lg border-r border-white/10 min-h-screen">
          <nav className="p-4 space-y-2">
            <button
              onClick={() => setActiveSection('overview')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                activeSection === 'overview'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span>数据概览</span>
            </button>
            
            <button
              onClick={() => setActiveSection('content')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                activeSection === 'content'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileText className="w-5 h-5" />
              <span>内容编辑</span>
            </button>
            
            <button
              onClick={() => setActiveSection('products')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                activeSection === 'products'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Video className="w-5 h-5" />
              <span>作品管理</span>
            </button>
            
            <button
              onClick={() => setActiveSection('messages')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                activeSection === 'messages'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span>留言管理</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {activeSection === 'overview' && renderOverview()}
          {activeSection === 'content' && renderContentEditor()}
          {activeSection === 'products' && renderProductManager()}
          {activeSection === 'messages' && (
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-4">留言管理</h3>
              <p className="text-gray-400">暂无留言记录</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
