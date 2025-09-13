"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import axios from 'axios';

// Types - AudioFile interface removed as it's not used

interface LanguageResponse {
  languages: string[];
}

interface AudioContextType {
  availableLanguages: string[];
  currentAudioUrl: string | null;
  isLoading: boolean;
  error: string | null;
  fetchAvailableLanguages: () => Promise<void>;
  fetchAudioByLanguage: (language: string) => Promise<void>;
  clearError: () => void;
}

// Create context
const AudioContext = createContext<AudioContextType | undefined>(undefined);

// API base URL - adjust this to match your backend
const API_BASE_URL = 'https://elevenlab-clone-backend.vercel.app';

// Provider component
export const AudioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [availableLanguages, setAvailableLanguages] = useState<string[]>([]);
  const [currentAudioUrl, setCurrentAudioUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audioCache, setAudioCache] = useState<Record<string, string>>({});

  // Fetch available languages
  const fetchAvailableLanguages = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await axios.get<LanguageResponse>(`${API_BASE_URL}/api/audio/languages`);
      setAvailableLanguages(response.data.languages);
    } catch (err) {
      console.error('Error fetching languages:', err);
      setError('Failed to fetch available languages');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch audio URL by language
  const fetchAudioByLanguage = useCallback(async (language: string) => {
    // Check cache first
    if (audioCache[language]) {
      setCurrentAudioUrl(audioCache[language]);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const response = await axios.get<{ url: string }>(`${API_BASE_URL}/api/audio/${language}`);
      const audioUrl = response.data.url;
      
      // Cache the result
      setAudioCache(prev => ({ ...prev, [language]: audioUrl }));
      setCurrentAudioUrl(audioUrl);
    } catch (err: unknown) {
      console.error('Error fetching audio:', err);
      
      // Handle rate limiting specifically
      if (axios.isAxiosError(err) && err.response?.status === 429) {
        setError('Too many requests. Please wait a moment and try again.');
      } else {
        setError(`Failed to fetch audio for ${language}`);
      }
      setCurrentAudioUrl(null);
    } finally {
      setIsLoading(false);
    }
  }, [audioCache]);

  // Clear error
  const clearError = () => {
    setError(null);
  };

  // Load available languages on mount
  useEffect(() => {
    fetchAvailableLanguages();
  }, [fetchAvailableLanguages]);

  const value: AudioContextType = {
    availableLanguages,
    currentAudioUrl,
    isLoading,
    error,
    fetchAvailableLanguages,
    fetchAudioByLanguage,
    clearError,
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
};

// Custom hook to use the context
export const useAudio = (): AudioContextType => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
