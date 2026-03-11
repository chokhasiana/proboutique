import React, { createContext, useContext, useState, useEffect } from 'react';
import { siteConfig as initialConfig } from '../siteConfig';

interface LiveEditContextType {
  isEditing: boolean;
  setIsEditing: (val: boolean) => void;
  config: typeof initialConfig;
  updateConfig: (key: keyof typeof initialConfig, value: any) => void;
  saveConfig: () => Promise<void>;
  uploadImage: (file: File) => Promise<string>;
  checkPassword: (password: string) => boolean;
  isLoading: boolean;
}

const LiveEditContext = createContext<LiveEditContextType | undefined>(undefined);

export const LiveEditProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [config, setConfig] = useState(initialConfig);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch config on mount
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await fetch('/api/config');
        const contentType = response.headers.get('content-type');
        
        if (response.ok && contentType && contentType.includes('application/json')) {
          const data = await response.json();
          setConfig(data);
        } else if (response.status === 404) {
          // If not found, save the initial config to DB
          await fetch('/api/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(initialConfig)
          });
        } else {
          const text = await response.text();
          console.error('Unexpected response from server:', text);
        }
      } catch (error) {
        console.error('Failed to fetch config:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchConfig();
  }, []);

  const updateConfig = (key: keyof typeof initialConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const saveConfig = async () => {
    try {
      const response = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      if (!response.ok) throw new Error('Failed to save config');
    } catch (error) {
      console.error('Save error:', error);
      alert('Failed to save changes permanently.');
    }
  };

  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData
    });
    if (!response.ok) throw new Error('Upload failed');
    const data = await response.json();
    return data.imageUrl;
  };

  const checkPassword = (password: string) => {
    if (password === '8113178') {
      setIsEditing(true);
      return true;
    }
    return false;
  };

  return (
    <LiveEditContext.Provider value={{ isEditing, setIsEditing, config, updateConfig, saveConfig, uploadImage, checkPassword, isLoading }}>
      {children}
    </LiveEditContext.Provider>
  );
};

export const useLiveEdit = () => {
  const context = useContext(LiveEditContext);
  if (!context) throw new Error('useLiveEdit must be used within a LiveEditProvider');
  return context;
};
