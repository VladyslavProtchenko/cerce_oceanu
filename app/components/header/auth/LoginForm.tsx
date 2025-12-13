'use client';

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";
import { PhoneInput } from "@/components/PhoneInput";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FcGoogle } from "react-icons/fc";
import { phoneSchema } from "@/types/schemas";
import { useAuth } from "@/hooks/useAuth";
import { IoChevronBack } from "react-icons/io5";
import { OTPInput } from "./OTPInput";
import { Checkbox } from "@/components/ui/checkbox";
import { useStatesStore } from "@/store/useStatesStore";
import type { RecaptchaVerifier } from "firebase/auth";

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
  }
}

type FormValues = {
  phone: string;
};

export default function LoginForm() {
  const { isCodeSent } = useStatesStore();
  return (
    <div className='w-full max-w-[460px] absolute top-16 right-2.5 bg-white rounded-xl shadow-xl p-10'>
      <div style={{ display: isCodeSent ? 'none' : 'block' }}>
        <PhoneForm />
      </div>
      <div style={{ display: isCodeSent ? 'block' : 'none' }}>  
        <VerificationCode />
      </div>
    </div>
  );
}

const PhoneForm = () => {
  const t = useTranslations();
  const { signInWithGoogle, sendPhoneCode } = useAuth();
  const [loading, setLoading] = useState(false);
  const { setPhoneNumber, setIsCodeSent } = useStatesStore();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phone: "" },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      setLoading(true);
      console.log('📱 Sending SMS code to:', data.phone);
      await sendPhoneCode(data.phone);
      setPhoneNumber(data.phone);
      setIsCodeSent(true);
      console.log('✅ SMS code sent successfully!');
    } catch (error: any) {
      console.error('❌ Error sending SMS:', error);
    } finally {
      setLoading(false);
    }
  };
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const user = await signInWithGoogle();
      console.log(user);
    } catch (error) {
      console.error("Google login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex flex-col gap-6'>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col ">
        <h1 className="Poppins font-semibold text-xl mb-6">{t("login")}</h1>

        <div className="relative flex flex-col gap-2 mb-5">
          <label className="text-sm text-gray">
            {t("delivery-form.phone")}
          </label>

          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <PhoneInput
                {...field}
                defaultCountry="PL"
                placeholder={t("delivery-form.phone-placeholder")}
                className={cn(errors.phone && "border-red")}
              />
            )}
          />

          {errors.phone?.message && (
            <p className="absolute -bottom-5 left-2 text-red-500 text-xs">
              {errors.phone.message.toString()}
            </p>
          )}
        </div>
        <Button 
          type="submit" 
          className="w-full h-10 text-base bg-orange text-white rounded hover:bg-orange/90"
        >
          {t('login-button')}
        </Button>
      </form>
      <Separator />
        <Button 
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full h-10 text-base bg-[#333] text-white rounded hover:bg-[#444]"
        >
          <FcGoogle className="size-5" />
          {loading ? t('sending-code') : t('login-with-google')}
      </Button>
      {/* Контейнер для reCAPTCHA */}
      <div id="recaptcha-container"></div>
    </div>
  );
};

const VerificationCode = () => {
  const t = useTranslations();
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const { phoneNumber, setIsCodeSent, setPhoneNumber } = useStatesStore();
  const { verifyPhoneCode, sendPhoneCode } = useAuth();

  const handleVerify = async () => {
    if (code.length !== 6) {
      console.error('Code must be 6 digits');
      return;
    }
    if (!acceptTerms) {
      console.error('Please accept terms');
      return;
    }

    try {
      setLoading(true);
      console.log('🔐 Verifying code:', code);
      const user = await verifyPhoneCode(code);
      console.log('✅ Phone verification successful! User:', user);
      // Здесь можно добавить редирект или обновление UI
    } catch (error: any) {
      console.error('❌ Verification error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setLoading(true);
      console.log('📱 Resending SMS code to:', phoneNumber);
      await sendPhoneCode(phoneNumber);
      setCode('');
      console.log('✅ SMS code resent!');
    } catch (error: any) {
      console.error('❌ Error resending SMS:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div 
        onClick={() => {
          // Очищаем reCAPTCHA при возврате к форме телефона
          if (window.recaptchaVerifier) {
            try {
              window.recaptchaVerifier.clear();
              window.recaptchaVerifier = undefined;
            } catch (e) {
              console.warn('Error clearing recaptcha', e);
            }
          }
          const container = document.getElementById('recaptcha-container');
          if (container) {
            container.innerHTML = '';
          }
          setIsCodeSent(false);
        }} 
        className="flex items-center rubik text-orange text-[16px] mb-2.5 cursor-pointer"
      >
        <IoChevronBack size={20} /> {t('change-phone')}
      </div>
      <p className="Rubik text-gray mb-2.5">{t('enter-code')}</p>
      <div className="Poppins font-semibold text-xl mb-6">{phoneNumber}</div>
      <OTPInput value={code} onChange={setCode} />
      <div className="flex items-start gap-2  my-5 cursor-pointer">
        <Checkbox 
          className="mt-1"
          id="accept-terms" 
          checked={acceptTerms} 
          onCheckedChange={(checked) => setAcceptTerms(checked === 'indeterminate' ? false : checked)} 
        /> 
        <label 
          htmlFor="accept-terms" 
          className="Rubik text-gray cursor-pointer"
        >{t('accept-terms')}</label>
      </div>
      <div className="flex flex-col gap-2">
        <Button 
          onClick={handleVerify}
          disabled={loading || code.length !== 6 || !acceptTerms}
          className="w-full h-10 text-base bg-orange text-white rounded hover:bg-orange/90"
        > 
          {loading ? t('verifying') : t('login-button')} 
        </Button>
        <Button 
          onClick={handleResend}
          disabled={loading}
          variant="outline" 
          className="w-full h-10 text-base border-orange text-orange rounded hover:bg-orange/10"
        > 
          {t('send-again')} 
        </Button>
      </div>
      <div id="recaptcha-container"></div>
    </div>
  );
}
