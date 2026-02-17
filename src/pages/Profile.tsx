import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { userService } from '../services/api';
import { Layout } from '../components/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { User, Ruler, Weight, Clock, Heart } from 'lucide-react';
import { UserProfile } from '../types';

export const Profile: React.FC = () => {
  const { user, updateProfile } = useAppStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<UserProfile>>(user || {});
  const [loading, setLoading] = useState(false);

  if (!user) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
        ...prev,
        [name]: name === 'age' || name === 'height' || name === 'weight' ? Number(value) : value
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
        const updated = await userService.updateProfile(user.id, formData);
        updateProfile(updated);
        setIsEditing(false);
    } catch (error) {
        console.error("Failed to update profile", error);
        alert("Failed to update profile.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
             <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Your Profile</h1>
             <Button 
                variant={isEditing ? 'outline' : 'primary'}
                onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
             >
                {isEditing ? 'Cancel' : 'Edit Profile'}
             </Button>
        </div>

        <Card className="dark:bg-gray-800 dark:border-gray-700">
            <div className="flex flex-col md:flex-row gap-8 items-start">
                 {/* Avatar Placeholder */}
                 <div className="w-24 h-24 rounded-full bg-earthy-green/10 flex items-center justify-center text-earthy-green mx-auto md:mx-0">
                    <User className="h-10 w-10" />
                 </div>

                 <div className="flex-1 w-full space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Full Name</label>
                            {isEditing ? (
                                <input name="name" value={formData.name || ''} onChange={handleChange} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                            ) : (
                                <p className="text-lg font-medium text-gray-900 dark:text-white">{user.name}</p>
                            )}
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</label>
                            <p className="text-lg text-gray-700 dark:text-gray-300">{user.email}</p>
                        </div>
                    </div>

                    <hr className="border-gray-100 dark:border-gray-700" />

                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Body Stats</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="space-y-1">
                            <label className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400"><Clock className="h-3 w-3" /> Age</label>
                            {isEditing ? (
                                <input type="number" name="age" value={formData.age || ''} onChange={handleChange} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                            ) : (
                                <p className="font-semibold">{user.age} yo</p>
                            )}
                        </div>
                        <div className="space-y-1">
                             <label className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400"><Ruler className="h-3 w-3" /> Height (cm)</label>
                             {isEditing ? (
                                <input type="number" name="height" value={formData.height || ''} onChange={handleChange} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                            ) : (
                                <p className="font-semibold">{user.height || '-'}</p>
                            )}
                        </div>
                        <div className="space-y-1">
                             <label className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400"><Weight className="h-3 w-3" /> Weight (kg)</label>
                             {isEditing ? (
                                <input type="number" name="weight" value={formData.weight || ''} onChange={handleChange} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                            ) : (
                                <p className="font-semibold">{user.weight || '-'}</p>
                            )}
                        </div>
                        <div className="space-y-1">
                             <label className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400"><User className="h-3 w-3" /> Gender</label>
                             {isEditing ? (
                                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            ) : (
                                <p className="font-semibold capitalize">{user.gender}</p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-1">
                            <label className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400"><Heart className="h-3 w-3" /> Lifestyle</label>
                             {isEditing ? (
                                <input name="lifestyle" value={formData.lifestyle || ''} onChange={handleChange} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="e.g. Sedentary, Active..." />
                            ) : (
                                <p className="font-medium text-gray-800 dark:text-gray-200">{user.lifestyle || 'Not specified'}</p>
                            )}
                    </div>

                    {isEditing && (
                        <div className="pt-4 flex justify-end">
                            <Button onClick={handleSave} disabled={loading}>
                                {loading ? 'Saving...' : 'Save Changes'}
                            </Button>
                        </div>
                    )}
                 </div>
            </div>
        </Card>
      </div>
    </Layout>
  );
};
