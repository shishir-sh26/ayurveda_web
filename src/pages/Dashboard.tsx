
import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Layout } from '../components/Layout';
import { Link } from 'react-router-dom';
import { Activity, Droplets, Flame, Wind, ArrowRight } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAppStore();

  if (!user) {
    return <div>Loading...</div>;
  }

  const getDoshaIcon = (dosha: string) => {
    switch (dosha.toLowerCase()) {
      case 'vata': return <Wind className="h-6 w-6 text-blue-400" />;
      case 'pitta': return <Flame className="h-6 w-6 text-red-500" />;
      case 'kapha': return <Droplets className="h-6 w-6 text-green-500" />;
      default: return <Activity className="h-6 w-6 text-gray-400" />;
    }
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <section className="text-center py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Namaste, {user.name}
          </h1>
          <p className="text-lg text-gray-600">
            Your journey to balance begins here.
          </p>
        </section>

        {/* Access Baseline Prakriti */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-earthy-green/10 to-transparent border-earthy-green/30">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Your Prakriti</h3>
                <p className="text-3xl font-bold text-earthy-green mt-2">
                  {user.prakriti.primary}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Baseline Constitution
                </p>
              </div>
              <div className="p-3 bg-white rounded-full shadow-sm">
                {getDoshaIcon(user.prakriti.primary.split('-')[0])}
              </div>
            </div>
            
            <div className="mt-6 flex gap-2">
               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                 Balanced
               </span>
            </div>
          </Card>

          <Card className="flex flex-col justify-center items-center text-center p-8 bg-white border-dashed border-2 border-gray-200">
            <div className="mb-4 p-4 bg-warm-sand rounded-full">
               <Activity className="h-8 w-8 text-earthy-green" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Track Your Day</h3>
            <p className="text-gray-500 mb-6 max-w-xs">
              Log your meals, sleep, and lifestyle to get personalized insights.
            </p>
            <Link to="/log">
              <Button size="lg" className="shadow-lg shadow-green-200 group">
                Start Daily Entry
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            

          </Card>
        </div>

        {/* Dosha Breakdown Mini-View */}
        <section>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Constitution Breakdown</h3>
          <div className="grid grid-cols-3 gap-4">
             {['Vata', 'Pitta', 'Kapha'].map((dosha) => {
               const key = dosha.toLowerCase() as keyof typeof user.prakriti;
               // Skip 'primary' key
               if (key === 'primary') return null;
               const value = user.prakriti[key];
               
               return (
                 <Card key={dosha} className="text-center py-4" padding="sm">
                   <p className="text-gray-500 text-sm font-medium">{dosha}</p>
                   <p className="text-2xl font-bold text-gray-900 mt-1">{value}%</p>
                   <div className="w-full bg-gray-100 rounded-full h-1.5 mt-3">
                     <div 
                        className={`h-1.5 rounded-full ${
                          dosha === 'Vata' ? 'bg-blue-300' : 
                          dosha === 'Pitta' ? 'bg-red-300' : 'bg-green-300'
                        }`} 
                        style={{ width: `${value}%` }}
                     />
                   </div>
                 </Card>
               )
             })}
          </div>
        </section>
      </div>
    </Layout>
  );
};
