import { motion } from "framer-motion";
import { ArrowRight, Calendar, CheckCircle, Star, Users } from "lucide-react";
import { Link } from "react-router";
import { SocialProof } from "../SocialProof";

export const HeroHomePage = () => {
  const features = [
    {
      icon: CheckCircle,
      text: "Smart Task Organization",
      color: "text-emerald-500",
    },
    { icon: Users, text: "Team Collaboration", color: "text-blue-500" },
    { icon: Calendar, text: "Deadline Management", color: "text-purple-500" },
  ];
  return (
    <div className="min-h-[80vh] relative overflow-hidden">
      <div className="relative z-10 container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-secondary/20 to-info/20 border border-secondary/30 backdrop-blur-sm">
              <Star className="w-4 h-4 text-yellow-400 mr-2" />
              <span className="text-sm font-medium text-white">
                Trusted by 50,000+ teams
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Organize
                <span className="block bg-gradient-to-r from-secondary via-primary to-info bg-clip-text text-transparent">
                  Everything
                </span>
                <span className="block text-3xl md:text-5xl lg:text-6xl font-light text-gray-300">
                  Effortlessly
                </span>
              </h1>

              <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
                Transform chaos into clarity. Streamline your workflow, boost
                team productivity, and never miss a deadline again with our
                intelligent task management platform.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
                >
                  <feature.icon className={`w-4 h-4 ${feature.color} mr-2`} />
                  <span className="text-sm text-white font-medium">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to={"/login"}
                className="group bg-gradient-to-r from-secondary to-primary hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-500 flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Social Proof */}
            <SocialProof />
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Dashboard Mockup */}
            <div className="relative px-6 py-4 sm:px-0 sm:py-0">
              <div className="bg-neutral backdrop-blur-sm rounded-2xl shadow-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-secondary to-primary rounded-lg"></div>
                    <span className="font-semibold text-gray-300">
                      TaskFlow
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-error rounded-full"></div>
                    <div className="w-3 h-3 bg-warning rounded-full"></div>
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                  </div>
                </div>

                {/* Task Items */}
                <div className="space-y-3">
                  <div className="flex items-center p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-l-4 border-green-400">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-800">
                        Complete project proposal
                      </div>
                      <div className="text-xs text-gray-500">Due today</div>
                    </div>
                  </div>

                  <div className="flex items-center p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-l-4 border-blue-400">
                    <div className="w-5 h-5 border-2 border-blue-400 rounded-full mr-3"></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-800">
                        Team meeting prep
                      </div>
                      <div className="text-xs text-gray-500">Tomorrow</div>
                    </div>
                  </div>

                  <div className="flex items-center p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-l-4 border-purple-400">
                    <div className="w-5 h-5 border-2 border-purple-400 rounded-full mr-3"></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-800">
                        Design system updates
                      </div>
                      <div className="text-xs text-gray-500">Next week</div>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-6 pt-4 border-t">
                  <div className="flex justify-between text-sm text-gray-300 mb-2">
                    <span>Today's Progress</span>
                    <span>75%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full w-3/4"></div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-0 sm:-top-4 right-0 sm:-right-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-bounce">
                3 tasks completed! 🎉
              </div>

              <div className="absolute bottom-0 sm:-bottom-6 -left-2 sm:-left-6 bg-gradient-to-r from-emerald-400 to-green-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-pulse">
                Team productivity +40%
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
