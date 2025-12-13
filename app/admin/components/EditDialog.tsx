'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Filter, Product } from "@/types/types";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import CustomInput from "@/components/CustomInput";
import CustomSelect from "@/components/CustomSelect";
import { Textarea } from "@/components/ui/textarea";
import LoadImage from "./LoadImage";
import { Button } from "@/components/ui/button";
import { useUpdateProduct } from "@/hooks/useAdminProducts";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { createProductSchema } from "@/types/schemas";

const menuItems = [
  {
    label: 'Охолоджена продукція',
    value: 'chilled' as Filter,
  },
  {
    label: 'Заморожена продукція',
    value: 'frozen' as Filter,
  },
  {
    label: 'Готова продукція',
    value: 'ready' as Filter,
  },
  {
    label: 'Марінована продукція',
    value: 'marinated' as Filter,
  },
  {
    label: 'Сніданки',
    value: 'snacks' as Filter,
  },
];

const labelOptions = [
  {
    label: 'Топ',
    value: 'top',
  },
  {
    label: 'Новинка',
    value: 'new',
  },
  {
    label: 'Не вибрано',
    value: 'none',
  },
];




export default function EditDialog({
  isEdit, 
  setIsEdit, 
  item
}: {
  isEdit: boolean;
  setIsEdit: (open: boolean) => void;
    item: Product;
}) {
  const { mutate } = useUpdateProduct();
  const { register, control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      name: item.name,
      category: item.category || 'chilled' as Filter,
      description: item.description || '',
      weight: item.weight || 0,
      quantity: item.quantity || 0,
      price: String(item.price || 0),
      label: ((item as any).label || 'none') as 'top' | 'new' | 'none',
      image: null as File | null,
    },
  });

  const onSubmit = (data: any) => {
    const formData = {
      ...data,
      label: data.label === 'none' ? null : data.label,
    };
    mutate(
      { id: item.id, productData: formData },
      {
        onSuccess: () => {
          toast.success('Товар успішно оновлено!');
          setIsEdit(false);
        },
        onError: (error) => {
          toast.error(`Помилка оновлення товару: ${error.message}`);
        },
      }
    );
  }

  return (
    <Dialog open={isEdit} onOpenChange={setIsEdit}>
      <DialogContent className="!max-w-[1000px] !w-full bg-white">
        <DialogHeader>
          <DialogTitle className='Poppins text-xl'>Редагувати товар "{item.name}"</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col p-6'>
          <div className="grid grid-cols-2 gap-5 mb-3">
            <div className="flex flex-col gap-5">
              <CustomInput
                label="Назва*"
                placeholder="Введіть назву товару"
                name="name"
                register={register}
                error={errors.name?.message}
                type="text"
              />
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <div className="relative flex flex-col gap-2">
                    <label className="text-sm text-gray">Категорія*</label>
                    <CustomSelect
                      options={menuItems.map(item => ({ label: item.label, value: item.value }))}
                      placeholder="Оберіть категорію"
                      value={field.value || ''}
                      onChange={field.onChange}
                      className={`w-full bg-transparent !border rounded-xl ${errors.category ? '!border-red' : ''}`}
                    />
                    {errors.category && (
                      <p className="absolute -bottom-5 left-2 text-red-500 text-xs">{errors.category.message}</p>
                    )}
                  </div>
                )}
              />
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-col gap-2 relative">
                    <label htmlFor="description" className="text-sm text-gray">Опис*</label>
                    <Textarea
                      id="description"
                      {...field}
                      placeholder="Введіть опис товару"
                      className={`w-full min-h-[120px] border-solid rounded-xl ${
                        errors.description 
                          ? '!border-red text-red focus:border-red !ring-red/20 !focus:ring-red' 
                          : 'border-gray-200'
                      }`}
                    />
                    {errors.description && (
                      <p className="absolute -bottom-5 left-2 text-red-500 text-xs">{errors.description.message}</p>
                    )}
                  </div>
                )}
              />
              <CustomInput
                label="Вага порції (г)*"
                placeholder="Введіть вагу в грамах"
                name="weight"
                register={register}
                error={errors.weight?.message}
                type="number"
              />
              <CustomInput
                label="Кількість в 1 порції*"
                placeholder="Введіть кількість штук"
                name="quantity"
                register={register}
                error={errors.quantity?.message}
                type="number"
              />
              <div className="flex flex-col gap-2 relative">
                <label className="text-sm text-gray">Ціна (zl)*</label>
                <Input
                  type="text"
                  placeholder="Введіть ціну"
                  {...register('price')}
                  onKeyDown={(e) => {
                    // Разрешаем: цифры, точку, запятую, Backspace, Delete, Tab, стрелки
                    if (
                      !/^[0-9.,]$/.test(e.key) && 
                      !['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) &&
                      !(e.ctrlKey || e.metaKey) // Разрешаем Ctrl/Cmd комбинации (копировать, вставить и т.д.)
                    ) {
                      e.preventDefault();
                    }
                  }}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 ${
                    errors.price 
                      ? 'border-red text-red focus:border-red ring-red/20 focus:ring-red' 
                      : 'border-gray-200 focus:ring-orange/20'
                  }`}
                />
                {errors.price && (
                  <p className="absolute -bottom-5 left-2 text-red-500 text-xs">{errors.price.message as string}</p>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <Controller
                name="label"
                control={control}
                render={({ field }) => (
                  <div className="relative flex flex-col gap-2">
                    <label className="text-sm text-gray">Лейбл</label>
                    <CustomSelect
                      options={labelOptions.map(item => ({ label: item.label, value: item.value}))}
                      placeholder="Оберіть лейбл"
                      value={field.value || 'none'}
                      onChange={field.onChange}
                      className="w-full bg-transparent !border rounded-xl"
                    />
                  </div>
                )}
              />
              <Controller
                name="image"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <LoadImage
                    value={value}
                    currentImage={item.imageUrl}
                    onChange={onChange}
                  />
                )}
              />
            </div>
          </div>
          <Button type="submit" className="self-end">Зберегти</Button>
        </form>
        
      </DialogContent>
    </Dialog>
  )
}