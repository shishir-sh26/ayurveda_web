
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { userService } from '../services/api'; // Placeholder for userService
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Layout } from '../components/Layout';
import { UserProfile } from '../types';

export const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const { user, login } = useAppStore(); // Assuming login updates the store
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    ...user,
    gender: 'female', // Default or fetch from user
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (step === 1) {
      const age = Number(formData.age);
      if (age < 15) {
        alert("This application is only available for users aged 15 and above.");
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return; // Should be logged in to onboard

    try {
      const updatedUser = await userService.updateProfile(user.id, formData);
      login(updatedUser); // Update local store
      navigate('/dashboard');
    } catch (error) {
      console.error("Failed to update profile", error);
      // Handle error (e.g., show toast)
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <Card className="p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Step {step} of 3: {step === 1 ? "Basic Info" : step === 2 ? "Lifestyle" : "Medical History"}
            </h2>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
              <div 
                className="bg-earthy-green h-2.5 rounded-full transition-all duration-300" 
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <Input
                  label="Age"
                  name="age"
                  type="number"
                  value={formData.age || ''}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Height (cm)"
                  name="height"
                  type="number"
                  value={formData.height || ''}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Weight (kg)"
                  name="weight"
                  type="number"
                  value={formData.weight || ''}
                  onChange={handleChange}
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="block w-full rounded-2xl border-gray-300 shadow-sm focus:border-earthy-green focus:ring-earthy-green sm:text-sm px-4 py-2 border"
                  >
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lifestyle</label>
                  <select
                    name="lifestyle"
                    value={formData.lifestyle || ''}
                    onChange={handleChange}
                    className="block w-full rounded-2xl border-gray-300 shadow-sm focus:border-earthy-green focus:ring-earthy-green sm:text-sm px-4 py-2 border"
                  >
                    <option value="">Select...</option>
                    <option value="sedentary">Sedentary (Little to no exercise)</option>
                    <option value="active">Active (Exercise 1-3 times/week)</option>
                    <option value="athletic">Athletic (Exercise 4+ times/week)</option>
                  </select>
                </div>
                {/* Add more lifestyle questions here if needed */}
              </div>
            )}

             {step === 3 && (
              <div className="space-y-4">
                 {/* Placeholder for Medical History - in MVP this might just be a text area or simple confirm */}
                 <p className="text-gray-600">
                   Do you have any existing medical conditions or are you taking any medication?
                 </p>
                 <textarea
                    className="block w-full rounded-2xl border-gray-300 shadow-sm focus:border-earthy-green focus:ring-earthy-green sm:text-sm px-4 py-2 border"
                    rows={4}
                    placeholder="Optional..."
                 ></textarea>
              </div>
            )}

            <div className="flex justify-between mt-8">
              {step > 1 && (
                <Button type="button" variant="outline" onClick={handleBack}>
                  Back
                </Button>
              )}
              {step < 3 ? (
                <Button type="button" onClick={handleNext} className="ml-auto">
                  Next
                </Button>
              ) : (
                <Button type="submit" className="ml-auto">
                  Complete Profile
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </Layout>
  );
};
