import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useDispatch } from 'react-redux';
import { addRequest } from '../../../entities/request/model/slice';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';

const requestSchema = z.object({
  fullName: z.string().min(3, 'Минимум 3 символа'),
  email: z.string().email('Некорректный email'),
  phone: z.string().min(10, 'Минимум 10 цифр'),
  address: z.string().min(5, 'Укажите город, улицу и номер квартиры'),
  serviceType: z.enum(['internet', 'tv', 'video', 'smart_home']),
});

type RequestFormValues = z.infer<typeof requestSchema>;

export const SubmitRequestForm = ({ onSuccess }: { onSuccess?: () => void }) => {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RequestFormValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      serviceType: 'internet',
    },
  });

  const onSubmit = async (data: RequestFormValues) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    dispatch(addRequest(data as any));
    reset();
    if (onSuccess) onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
      <div className="mb-4">
        <h3 className="text-2xl font-bold text-slate-900">Подключить Уфанет</h3>
        <p className="text-sm text-slate-500">Заполните форму и мы перезвоним вам</p>
      </div>
      
      <Input
        label="Как вас зовут?"
        placeholder="ФИО"
        {...register('fullName')}
        error={errors.fullName?.message}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Телефон"
          placeholder="+7 (___) ___-__-__"
          {...register('phone')}
          error={errors.phone?.message}
        />
        <Input
          label="Email (для договора)"
          type="email"
          placeholder="email@example.com"
          {...register('email')}
          error={errors.email?.message}
        />
      </div>

      <Input
        label="Адрес"
        placeholder="Уфа, ул. Ленина, д. 1, кв. 10"
        {...register('address')}
        error={errors.address?.message}
      />

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">Что хотите подключить?</label>
        <select
          {...register('serviceType')}
          className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6600]"
        >
          <option value="internet">Высокоскоростной Интернет</option>
          <option value="tv">Цифровое и кабельное ТВ</option>
          <option value="video">Видеонаблюдение</option>
          <option value="smart_home">Умный дом и Домофония</option>
        </select>
      </div>

      <Button type="submit" className="w-full text-lg h-12" disabled={isSubmitting}>
        {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
      </Button>
      
      <p className="text-[10px] text-center text-slate-400">
        Нажимая кнопку, вы даете согласие на обработку персональных данных
      </p>
    </form>
  );
};
