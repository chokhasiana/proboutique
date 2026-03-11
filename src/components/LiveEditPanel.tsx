import React, { useState, useRef } from 'react';
import { useLiveEdit } from './LiveEditContext';
import { useTheme } from './ThemeProvider';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, Lock, Upload, Loader2, Palette, ShoppingBag, Plus, Trash2 } from 'lucide-react';

export const LiveEditPanel: React.FC = () => {
  const { isEditing, setIsEditing, config, updateConfig, saveConfig, uploadImage, checkPassword } = useLiveEdit();
  const { setTheme } = useTheme();
  const [password, setPassword] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, targetKey: keyof typeof config | { type: 'product', id: string }) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await uploadImage(file);
      if (typeof targetKey === 'string') {
        updateConfig(targetKey as any, url);
      } else if (typeof targetKey === 'object' && 'type' in targetKey && targetKey.type === 'product') {
        const newProducts = config.products.map(p => 
          p.id === targetKey.id ? { ...p, image: url } : p
        );
        updateConfig('products', newProducts);
      }
    } catch (error) {
      alert('Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    await saveConfig();
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleThemeChange = (newTheme: any) => {
    updateConfig('theme', newTheme);
    setTheme(newTheme);
  };

  const updateProduct = (id: string, field: string, value: any) => {
    const newProducts = config.products.map(p => 
      p.id === id ? { ...p, [field]: value } : p
    );
    updateConfig('products', newProducts);
  };

  const addProduct = () => {
    const newProduct = {
      id: Date.now().toString(),
      title: 'New Product',
      price: '$0',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
      category: 'Uncategorized',
      description: 'Product description goes here.'
    };
    updateConfig('products', [...config.products, newProduct]);
  };

  const removeProduct = (id: string) => {
    if (confirm('Are you sure you want to remove this product?')) {
      updateConfig('products', config.products.filter(p => p.id !== id));
    }
  };

  const ImageUploadField = ({ label, targetKey }: { label: string, targetKey: keyof typeof config | { type: 'product', id: string } }) => (
    <div className="space-y-2">
      <label className="text-[8px] uppercase tracking-widest opacity-50">{label}</label>
      <div 
        onClick={() => {
          const input = document.createElement('input');
          input.type = 'file';
          input.accept = 'image/*';
          input.onchange = (e: any) => handleFileUpload(e, targetKey);
          input.click();
        }}
        className="w-full bg-muted border border-dashed border-border p-4 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors"
      >
        {isUploading ? (
          <Loader2 className="animate-spin opacity-50" size={20} />
        ) : (
          <>
            <Upload size={16} className="mb-2 opacity-50" />
            <span className="text-[8px] uppercase tracking-widest opacity-50">Upload Image</span>
          </>
        )}
      </div>
    </div>
  );

  if (!isEditing && !showLogin) {
    return (
      <button 
        onClick={() => setShowLogin(true)}
        className="fixed bottom-6 right-6 z-[60] w-10 h-10 bg-fg text-bg rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
        title="Admin Login"
      >
        <Lock size={16} />
      </button>
    );
  }

  return (
    <AnimatePresence>
      {(showLogin || isEditing) && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setShowLogin(false); setIsEditing(false); }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[55]"
          />

          {/* Sidebar */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-[60] w-full max-w-md h-full bg-bg border-l border-border shadow-2xl flex flex-col"
          >
            <div className="p-8 border-b border-border flex justify-between items-center bg-muted/30">
              <div>
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-50 mb-1">
                  Boutique Engine v2.0
                </h3>
                <h2 className="text-xl font-serif">
                  {isEditing ? 'Live Editor' : 'Admin Access'}
                </h2>
              </div>
              <button 
                onClick={() => { setShowLogin(false); setIsEditing(false); }} 
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-fg hover:text-bg transition-all"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-10 no-scrollbar">
              {!isEditing ? (
                <div className="space-y-6 py-10">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest opacity-50">Security Key</label>
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-muted border border-border p-4 text-sm rounded-xl focus:outline-none focus:ring-1 focus:ring-fg/20 transition-all"
                    />
                  </div>
                  <button 
                    onClick={() => {
                      if (checkPassword(password)) {
                        setShowLogin(false);
                        setPassword('');
                      } else {
                        alert('Incorrect Password');
                      }
                    }}
                    className="w-full bg-fg text-bg py-4 text-[10px] uppercase tracking-[0.2em] font-bold rounded-xl hover:opacity-90 transition-opacity"
                  >
                    Unlock Atelier
                  </button>
                </div>
              ) : (
                <div className="space-y-12">
                  {/* Theme Section */}
                  <section className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Palette size={14} className="opacity-50" />
                      <h4 className="text-[10px] uppercase tracking-widest font-bold">Visual Identity</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {(['industrial', 'minimalist', 'obsidian', 'ivory'] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => handleThemeChange(t)}
                          className={`text-[9px] uppercase tracking-widest py-4 rounded-xl border transition-all ${
                            config.theme === t 
                              ? 'bg-fg text-bg border-fg shadow-lg' 
                              : 'bg-muted text-fg border-border opacity-50 hover:opacity-100'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Product Catalog Section */}
                  <section className="space-y-6">
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <div className="flex items-center gap-2">
                        <ShoppingBag size={14} className="opacity-50" />
                        <h4 className="text-[10px] uppercase tracking-widest font-bold">Product Catalog</h4>
                      </div>
                      <button 
                        onClick={addProduct}
                        className="flex items-center gap-1 text-[8px] uppercase tracking-widest bg-fg text-bg px-2 py-1 rounded hover:opacity-80 transition-opacity"
                      >
                        <Plus size={10} /> Add Item
                      </button>
                    </div>

                    <div className="space-y-8">
                      {config.products.map((product) => (
                        <div key={product.id} className="p-4 bg-muted/30 rounded-2xl border border-border space-y-4 relative group">
                          <button 
                            onClick={() => removeProduct(product.id)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                          >
                            <Trash2 size={12} />
                          </button>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-[8px] uppercase tracking-widest opacity-50">Title</label>
                              <input 
                                type="text" 
                                value={product.title}
                                onChange={(e) => updateProduct(product.id, 'title', e.target.value)}
                                className="w-full bg-bg border border-border p-2 text-xs rounded-lg focus:outline-none"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-[8px] uppercase tracking-widest opacity-50">Price</label>
                              <input 
                                type="text" 
                                value={product.price}
                                onChange={(e) => updateProduct(product.id, 'price', e.target.value)}
                                className="w-full bg-bg border border-border p-2 text-xs rounded-lg focus:outline-none"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[8px] uppercase tracking-widest opacity-50">Category</label>
                            <input 
                              type="text" 
                              value={product.category}
                              onChange={(e) => updateProduct(product.id, 'category', e.target.value)}
                              className="w-full bg-bg border border-border p-2 text-xs rounded-lg focus:outline-none"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-[8px] uppercase tracking-widest opacity-50">Description</label>
                            <textarea 
                              value={product.description}
                              onChange={(e) => updateProduct(product.id, 'description', e.target.value)}
                              className="w-full bg-bg border border-border p-2 text-xs rounded-lg focus:outline-none h-20 resize-none"
                            />
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-lg overflow-hidden border border-border flex-shrink-0">
                              <img src={product.image} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                              <ImageUploadField label="Product Photo" targetKey={{ type: 'product', id: product.id }} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Branding Section */}
                  <section className="space-y-6">
                    <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30 border-b border-border pb-2">Core Branding</h4>
                    
                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-widest opacity-50">Boutique Name</label>
                      <input 
                        type="text" 
                        value={config.boutiqueName}
                        onChange={(e) => updateConfig('boutiqueName', e.target.value)}
                        className="w-full bg-muted border border-border p-4 text-sm rounded-xl focus:outline-none"
                      />
                    </div>

                    <ImageUploadField label="Primary Logo" targetKey="logoUrl" />
                  </section>

                  {/* Hero Section */}
                  <section className="space-y-6">
                    <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30 border-b border-border pb-2">Hero Experience</h4>
                    
                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-widest opacity-50">Headline</label>
                      <input 
                        type="text" 
                        value={config.heroTitle}
                        onChange={(e) => updateConfig('heroTitle', e.target.value)}
                        className="w-full bg-muted border border-border p-4 text-sm rounded-xl focus:outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-widest opacity-50">Sub-headline</label>
                      <textarea 
                        value={config.heroSubtitle}
                        onChange={(e) => updateConfig('heroSubtitle', e.target.value)}
                        className="w-full bg-muted border border-border p-4 text-sm rounded-xl focus:outline-none h-24 resize-none"
                      />
                    </div>

                    <ImageUploadField label="Hero Background" targetKey="heroImage" />
                  </section>

                  {/* About & Vision */}
                  <section className="space-y-8">
                    <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30 border-b border-border pb-2">Editorial Content</h4>
                    
                    <div className="space-y-4 p-4 bg-muted/30 rounded-2xl border border-border">
                      <h5 className="text-[9px] uppercase tracking-widest font-bold">About Us</h5>
                      <input 
                        type="text" 
                        value={config.aboutTitle}
                        onChange={(e) => updateConfig('aboutTitle', e.target.value)}
                        className="w-full bg-bg border border-border p-3 text-xs rounded-lg focus:outline-none"
                        placeholder="Title"
                      />
                      <textarea 
                        value={config.aboutText}
                        onChange={(e) => updateConfig('aboutText', e.target.value)}
                        className="w-full bg-bg border border-border p-3 text-xs rounded-lg focus:outline-none h-24 resize-none"
                        placeholder="Description"
                      />
                      <ImageUploadField label="About Image" targetKey="aboutImage" />
                    </div>

                    <div className="space-y-4 p-4 bg-muted/30 rounded-2xl border border-border">
                      <h5 className="text-[9px] uppercase tracking-widest font-bold">Vision</h5>
                      <input 
                        type="text" 
                        value={config.visionTitle}
                        onChange={(e) => updateConfig('visionTitle', e.target.value)}
                        className="w-full bg-bg border border-border p-3 text-xs rounded-lg focus:outline-none"
                        placeholder="Title"
                      />
                      <textarea 
                        value={config.visionText}
                        onChange={(e) => updateConfig('visionText', e.target.value)}
                        className="w-full bg-bg border border-border p-3 text-xs rounded-lg focus:outline-none h-24 resize-none"
                        placeholder="Description"
                      />
                      <ImageUploadField label="Vision Image" targetKey="visionImage" />
                    </div>
                  </section>

                  {/* Location */}
                  <section className="space-y-6">
                    <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30 border-b border-border pb-2">Flagship Location</h4>
                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-widest opacity-50">Address</label>
                      <textarea 
                        value={config.address}
                        onChange={(e) => updateConfig('address', e.target.value)}
                        className="w-full bg-muted border border-border p-4 text-sm rounded-xl focus:outline-none h-24 resize-none"
                      />
                    </div>
                  </section>
                </div>
              )}
            </div>

            {isEditing && (
              <div className="p-8 border-t border-border bg-bg">
                <button 
                  onClick={handleSave}
                  disabled={isSaving}
                  className="w-full bg-fg text-bg py-5 text-[10px] uppercase tracking-[0.3em] font-bold rounded-xl flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {isSaving ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                  {isSaving ? 'Publishing Changes...' : 'Publish to Atelier'}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
