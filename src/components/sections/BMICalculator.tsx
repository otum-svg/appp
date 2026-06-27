import { useState } from "react";
import { motion } from "framer-motion";

export function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [bmiResult, setBmiResult] = useState<number | null>(null);
  const [status, setStatus] = useState<string>("");
  const [recommendation, setRecommendation] = useState<string>("");

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!height || !weight) return;

    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    const bmi = w / (h * h);
    
    setBmiResult(parseFloat(bmi.toFixed(1)));

    if (bmi < 18.5) {
      setStatus("Underweight");
      setRecommendation("Focus on a caloric surplus and our Strength Training program to build healthy mass.");
    } else if (bmi >= 18.5 && bmi < 24.9) {
      setStatus("Normal");
      setRecommendation("Great job! Maintain with our CrossFit or Functional Fitness programs.");
    } else if (bmi >= 25 && bmi < 29.9) {
      setStatus("Overweight");
      setRecommendation("Focus on our Weight Loss program and a slight caloric deficit.");
    } else {
      setStatus("Obese");
      setRecommendation("Start with low-impact Cardio and work with a Personal Trainer to safely transform.");
    }
  };

  return (
    <section className="py-24 bg-[#0B0B0B]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[2px] w-8 bg-primary"></div>
              <span className="text-primary font-subheading uppercase tracking-widest text-sm">Calculate BMI</span>
            </div>
            
            <h2 className="text-5xl font-heading text-white mb-6">
              KNOW YOUR <span className="text-primary">FITNESS LEVEL</span>
            </h2>
            
            <p className="text-muted-foreground font-body mb-8">
              Body Mass Index (BMI) is a simple measure using your height and weight to work out if your weight is healthy. Understand where you stand before beginning your transformation.
            </p>

            <form onSubmit={calculateBMI} className="space-y-6 bg-[#161616] p-8 border border-white/5 rounded-lg">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-subheading text-sm mb-2">Height (cm)</label>
                  <input 
                    type="number" 
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    required
                    className="w-full bg-[#0B0B0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-body"
                    placeholder="e.g. 175"
                  />
                </div>
                <div>
                  <label className="block text-white font-subheading text-sm mb-2">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                    className="w-full bg-[#0B0B0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-body"
                    placeholder="e.g. 70"
                  />
                </div>
                <div>
                  <label className="block text-white font-subheading text-sm mb-2">Age</label>
                  <input 
                    type="number" 
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-[#0B0B0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-body"
                    placeholder="e.g. 28"
                  />
                </div>
                <div>
                  <label className="block text-white font-subheading text-sm mb-2">Gender</label>
                  <select 
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full bg-[#0B0B0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-body appearance-none"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>
              <button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-subheading py-4 rounded-sm uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,77,0,0.4)]"
              >
                Calculate Now
              </button>
            </form>
          </div>

          <div className="lg:w-1/2 w-full flex justify-center">
            {bmiResult ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-br from-[#1F1F1F] to-[#161616] p-12 rounded-full border border-primary/30 w-full max-w-md aspect-square flex flex-col items-center justify-center text-center shadow-[0_0_50px_rgba(255,77,0,0.1)] relative"
              >
                <div className="absolute inset-0 border-[4px] border-dashed border-primary/20 rounded-full animate-[spin_60s_linear_infinite]"></div>
                <div className="text-muted-foreground font-subheading uppercase tracking-widest text-sm mb-2">Your BMI is</div>
                <div className="text-7xl font-stats font-bold text-white mb-4">{bmiResult}</div>
                
                <div className={`px-4 py-1 rounded-full font-subheading text-sm uppercase font-bold tracking-wider mb-4 ${
                  status === "Normal" ? "bg-green-500/20 text-green-500 border border-green-500/50" :
                  status === "Underweight" ? "bg-blue-500/20 text-blue-500 border border-blue-500/50" :
                  status === "Overweight" ? "bg-yellow-500/20 text-yellow-500 border border-yellow-500/50" :
                  "bg-red-500/20 text-red-500 border border-red-500/50"
                }`}>
                  {status}
                </div>
                
                <p className="text-white/80 font-body text-sm max-w-[250px]">
                  {recommendation}
                </p>
              </motion.div>
            ) : (
              <div className="w-full max-w-md aspect-square rounded-full border border-white/10 flex items-center justify-center text-white/20 font-subheading text-xl uppercase tracking-widest border-dashed">
                Awaiting Input
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
