import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';

const listingSchema = z.object({
  type: z.enum(['car', 'motorcycle']),
  brand: z.string().min(2, 'Brand is required'),
  model: z.string().min(1, 'Model is required'),
  year: z.coerce.number().min(1990).max(new Date().getFullYear() + 1),
  pricePerDay: z.coerce.number().min(10, 'Price must be at least $10'),
  location: z.string().min(3, 'Location is required'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  seats: z.coerce.number().min(1).max(10).optional(),
  transmission: z.enum(['Automatic', 'Manual']).optional(),
  fuelType: z.enum(['Gasoline', 'Electric', 'Hybrid', 'Diesel']).optional(),
  image: z.string().url('Must be a valid image URL')
});

type ListingFormData = z.infer<typeof listingSchema>;

const AddEditListing: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { vehicles, addVehicle, updateVehicle } = useData();
  
  const isEditing = !!id;
  const existingVehicle = isEditing ? vehicles.find(v => v.id === id) : null;

  useEffect(() => {
    if (isEditing && existingVehicle && existingVehicle.ownerId !== user?.id) {
      navigate('/dashboard/listings'); // Unauthorized edit attempt
    }
  }, [isEditing, existingVehicle, user, navigate]);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ListingFormData>({
    resolver: zodResolver(listingSchema) as any,
    defaultValues: existingVehicle ? {
      ...existingVehicle,
      image: existingVehicle.images[0],
      // Map back from lowercase to original select values if needed, 
      // but zod/react-hook-form might handle it if they match.
      transmission: existingVehicle.transmission === 'automatic' ? 'Automatic' : 'Manual',
      fuelType: existingVehicle.fuelType === 'petrol' ? 'Gasoline' : 
                existingVehicle.fuelType.charAt(0).toUpperCase() + existingVehicle.fuelType.slice(1)
    } : {
      type: 'car',
      transmission: 'Automatic',
      fuelType: 'Gasoline',
      seats: 5
    }
  });

  const onSubmit = async (data: any) => {
    if (!user) return;

    const vehicleData = {
      ...data,
      features: isEditing ? existingVehicle!.features : ['Air Conditioning', 'Bluetooth'], // Mocked features
    };

    try {
      if (isEditing && id) {
        await updateVehicle(id, vehicleData);
        toast.success('Listing updated successfully!');
      } else {
        await addVehicle(vehicleData);
        toast.success('Listing created successfully!');
      }
      navigate('/dashboard/listings');
    } catch (e: any) {
      console.error('Failed to save listing:', e);
      toast.error(e.message || 'Failed to save listing.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">
        {isEditing ? 'Edit Listing' : 'Create New Listing'}
      </h1>

      <div className="bg-white shadow-sm rounded-xl border border-slate-200 p-6 md:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">Vehicle Type</label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input type="radio" value="car" {...register('type')} className="text-brand focus:ring-brand" />
                  <span className="ml-2">Car</span>
                </label>
                <label className="flex items-center">
                  <input type="radio" value="motorcycle" {...register('type')} className="text-brand focus:ring-brand" />
                  <span className="ml-2">Motorcycle</span>
                </label>
              </div>
              {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type.message}</p>}
            </div>

            <Input
              label="Brand"
              {...register('brand')}
              error={errors.brand?.message}
              placeholder="e.g. Tesla"
            />
            
            <Input
              label="Model"
              {...register('model')}
              error={errors.model?.message}
              placeholder="e.g. Model 3"
            />

            <Input
              label="Year"
              type="number"
              {...register('year')}
              error={errors.year?.message}
            />

            <Input
              label="Price per day ($)"
              type="number"
              {...register('pricePerDay')}
              error={errors.pricePerDay?.message}
            />

            <div className="col-span-1 md:col-span-2">
              <Input
                label="Location (City, State)"
                {...register('location')}
                error={errors.location?.message}
                placeholder="e.g. San Francisco, CA"
              />
            </div>

            <Input
              label="Seats"
              type="number"
              {...register('seats')}
              error={errors.seats?.message}
            />

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Transmission</label>
              <select 
                {...register('transmission')}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
              >
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Fuel Type</label>
              <select 
                {...register('fuelType')}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
              >
                <option value="Gasoline">Gasoline</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Diesel">Diesel</option>
              </select>
            </div>

            <div className="col-span-1 md:col-span-2">
              <Input
                label="Image URL"
                {...register('image')}
                error={errors.image?.message}
                placeholder="https://images.unsplash.com/..."
                helperText="Provide a high-quality image URL of your vehicle."
              />
            </div>

            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea
                {...register('description')}
                rows={4}
                className={`w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent ${errors.description ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="Describe your vehicle..."
              />
              {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
            </div>

          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
            <Button type="button" variant="outline" onClick={() => navigate('/dashboard/listings')}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting}>
              {isEditing ? 'Save Changes' : 'Create Listing'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditListing;
