import { useEffect, useState } from 'react';
import { 
  signInWithPhoneNumber, 
  signInWithPopup,
  signOut,
  onIdTokenChanged,
  ConfirmationResult,
  RecaptchaVerifier,
  User,
} from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import { useAuthStore } from '@/store/useAuthStore';
import { setCookie, deleteCookie } from 'cookies-next';

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
    confirmationResult?: ConfirmationResult;
  }
}

export function useAuth() {
  const { user, loading, setUser, setLoading, logout: storeLogout } = useAuthStore();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        const token = await user.getIdToken();
        setCookie('session', token, { maxAge: 60 * 60 * 24 * 5 });
      } else {
        setUser(null);
        deleteCookie('session');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setLoading]);

  const signInWithGoogle = async () => {
    try {
      setError(null);
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error: any) {
      setError(error.message);
      throw error;
    }
  };

  const initRecaptcha = (containerId: string) => {
    if (window.recaptchaVerifier) {
      try {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = undefined;
      } catch (e) {
        console.warn('Error clearing recaptcha', e);
      }
    }

    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = '';
    }

    window.recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
      size: 'invisible',
      callback: () => {
        console.log('reCAPTCHA resolved');
      },
      'expired-callback': () => {
        console.log('reCAPTCHA expired');
        setError('reCAPTCHA expired. Please try again.');
        if (window.recaptchaVerifier) {
          try {
            window.recaptchaVerifier.clear();
            window.recaptchaVerifier = undefined;
          } catch (e) {}
        }
      },
    });
    
    return window.recaptchaVerifier;
  };

  const sendPhoneCode = async (phoneNumber: string) => {
    try {
      setError(null);
      
      // Проверяем формат номера
      console.log('📱 Original phone number:', phoneNumber);
      
      // Убеждаемся, что номер в международном формате
      let formattedPhone = phoneNumber.trim();
      if (!formattedPhone.startsWith('+')) {
        console.warn('⚠️ Phone number should start with +. Adding +...');
        formattedPhone = '+' + formattedPhone;
      }
      
      console.log('📱 Formatted phone number:', formattedPhone);
      
      const container = document.getElementById('recaptcha-container');
      if (!container) {
        throw new Error('reCAPTCHA container not found. Make sure <div id="recaptcha-container"></div> exists in the DOM.');
      }

      console.log('🔐 Initializing reCAPTCHA...');
      const recaptchaVerifier = initRecaptcha('recaptcha-container');
      
      console.log('📤 Sending SMS to Firebase...');
      const confirmationResult = await signInWithPhoneNumber(
        auth,
        formattedPhone,
        recaptchaVerifier
      );

      console.log('✅ Verification ID received:', confirmationResult.verificationId);
      console.log('📦 Full confirmationResult:', confirmationResult);
      window.confirmationResult = confirmationResult;
      
      // Важно: SMS может прийти с задержкой 10-30 секунд
      console.log('⏳ SMS should arrive within 10-30 seconds. Please check your phone.');
      
      return confirmationResult;
    } catch (error: any) {
      setError(error.message);
      console.error('Error sending SMS:', error);
      
      if (window.recaptchaVerifier) {
        try {
          window.recaptchaVerifier.clear();
        } catch(e) {
          console.warn('Error clearing recaptcha on error', e);
        }
        window.recaptchaVerifier = undefined;
      }
      
      const container = document.getElementById('recaptcha-container');
      if (container) {
        container.innerHTML = '';
      }
      
      throw error;
    }
  };

  const verifyPhoneCode = async (code: string) => {
    try {
      setError(null);
      if (!window.confirmationResult) {
        throw new Error('No confirmation result found');
      }
      const result = await window.confirmationResult.confirm(code);
      return result.user;
    } catch (error: any) {
      setError(error.message);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      storeLogout();
    } catch (error: any) {
      setError(error.message);
      throw error;
    }
  };

  return {
    user,
    loading,
    error,
    signInWithGoogle,
    sendPhoneCode,
    verifyPhoneCode,
    logout,
  };
}

