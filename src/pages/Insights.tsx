
import React, { useEffect, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { analysisService } from '../services/api';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Layout } from '../components/Layout';
import { AlertCircle, CheckCircle, ChevronRight, BarChart2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AnalysisData {
  balance: { vata: number; pitta: number; kapha: number };
  recommendations: string[];
}

export const Insights: React.FC = () => {
  const { user } = useAppStore();
  const [data, setData] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      analysisService.getInsights(user.id)
        .then(res => {
          setData(res);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [user]);

  if (loading) return (
    <Layout>
      <div className="flex h-[50vh] items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-earthy-green"></div>
      </div>
    </Layout>
  );

  if (!data) return null;

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
           <h1 className="text-3xl font-bold text-gray-900">Your Insights</h1>
           <span className="text-sm text-gray-500">Updated just now</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Dosha Balance Chart */}
          <Card className="col-span-1 lg:col-span-2">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <BarChart2 className="h-5 w-5 text-earthy-green" />
              Current Balance
            </h3>
            <div className="space-y-6">
               {['vata', 'pitta', 'kapha'].map((dosha) => {
                 const val = data.balance[dosha as keyof typeof data.balance];
                 const isHigh = val > 5;
                 const isLow = val < -5;
                 
                 return (
                   <div key={dosha} className="relative">
                      <div className="flex justify-between text-sm mb-1 capitalize">
                        <span className="font-medium text-gray-700">{dosha}</span>
                        <span className={`font-bold ${isHigh ? 'text-red-500' : isLow ? 'text-blue-500' : 'text-green-500'}`}>
                          {val > 0 ? `+${val}` : val}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                         <div 
                           className={`h-2 rounded-full transition-all duration-1000 ${
                             dosha === 'vata' ? 'bg-blue-400' : 
                             dosha === 'pitta' ? 'bg-red-400' : 'bg-green-400'
                           }`}
                           style={{ width: `${50 + (val * 2)}%` }} // Center at 50%
                         ></div>
                      </div>
                      <div className="absolute top-0 left-1/2 w-0.5 h-full bg-gray-300 -translate-x-1/2 opacity-50"></div>
                   </div>
                 );
               })}
               <div className="flex justify-between text-xs text-gray-400 px-1">
                 <span>Deficient</span>
                 <span>Balanced</span>
                 <span>Excess</span>
               </div>
            </div>
          </Card>

          {/* Safety Blindspot */}
          <Card className="bg-orange-50 border-orange-100">
             <h3 className="text-lg font-bold text-orange-700 mb-2 flex items-center gap-2">
               <AlertCircle className="h-5 w-5" />
               Safety Blindspot
             </h3>
             <p className="text-orange-800 text-sm leading-relaxed">
               Your Pitta is slightly aggravated. Avoid excessive heat exposure and spicy foods this week to prevent inflammation.
             </p>
          </Card>

          {/* Plan for Tomorrow */}
          <Card className="col-span-1 lg:col-span-3">
             <h3 className="text-lg font-semibold text-gray-800 mb-4">Plan for Tomorrow</h3>
             <div className="grid md:grid-cols-2 gap-4">
                {data.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-earthy-green/20">
                    <div className="mt-0.5 min-w-[20px]">
                      <CheckCircle className="h-5 w-5 text-earthy-green" />
                    </div>
                    <p className="text-gray-700">{rec}</p>
                  </div>
                ))}
             </div>
             
             <div className="mt-6 flex justify-center">
               <Button variant="outline">
                 View Full Weekly Plan
                 <ChevronRight className="ml-1 h-4 w-4" />
               </Button>
             </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};
