import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import {
  AmbientCyanField,
  RevealBlock,
  SectionIndexRail,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Search, TrendingUp, Share2, BarChart3 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const DigitalMarketingDetail = () => {
  const services = [
    {
      icon: Search,
      title: "Search Engine Optimization",
      description: "Improve search rankings and drive organic traffic to your website"
    },
    {
      icon: Share2,
      title: "Social Media Marketing",
      description: "Build brand awareness and engage customers across social platforms"
    },
    {
      icon: TrendingUp,
      title: "Pay-Per-Click Advertising",
      description: "Targeted advertising campaigns that deliver immediate results"
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Data-driven insights to optimize your marketing performance"
    }
  ];

  const campaignData = [
    { channel: 'Google Ads', leads: 1250, cost: 180000, roi: 450 },
    { channel: 'Facebook Ads', leads: 980, cost: 120000, roi: 380 },
    { channel: 'SEO', leads: 2100, cost: 80000, roi: 650 },
    { channel: 'Social Media', leads: 750, cost: 60000, roi: 320 },
  ];

  const growthData = [
    { month: 'Jan', traffic: 15000, leads: 450, conversions: 85 },
    { month: 'Feb', traffic: 22000, leads: 680, conversions: 125 },
    { month: 'Mar', traffic: 35000, leads: 920, conversions: 180 },
    { month: 'Apr', traffic: 48000, leads: 1200, conversions: 240 },
    { month: 'May', traffic: 65000, leads: 1580, conversions: 320 },
    { month: 'Jun', traffic: 82000, leads: 2100, conversions: 450 },
  ];

  const channelDistribution = [
    { name: 'Organic Search', value: 35, color: '#3478F6' },
    { name: 'Paid Ads', value: 28, color: '#35E6FF' },
    { name: 'Social Media', value: 22, color: '#C5D0DC' },
    { name: 'Email Marketing', value: 10, color: '#64748B' },
    { name: 'Others', value: 5, color: '#14283D' },
  ];

  const benefits = [
    "Targeted technical & local SEO visibility growth",
    "Multi-channel lead qualification and capture funnels",
    "Conversion-rate optimization & landing page testing",
    "Disciplined cost-per-acquisition budget controls",
    "Weekly reporting & continuous campaign optimization"
  ];

  return (
    <Layout>
      <SeoHead
        title="Digital Marketing Analytics & Growth | Pawar Technology Services"
        description="Search engine optimization, social media marketing, PPC acquisition, and ROI analytics dashboards by Pawar Technology Services."
        path="/services/digital-marketing"
      />
      <section className="bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] pb-16 pt-28 sm:pb-20 sm:pt-32">
        <AmbientCyanField intensity="subtle" />
        <RevealBlock className="pts-container relative z-10 text-center">
          <p className="pts-eyebrow mb-4 text-[#00D9FF]">
            Growth &amp; Acquisition
          </p>
          <h1 className="pts-page-title mb-6 text-[#F7F9FC]">
            Digital <span className="font-editorial font-normal italic text-[#35E6FF]">Marketing</span>
          </h1>
          <p className="pts-lead mx-auto text-[#C7D2DE]">
            Comprehensive digital marketing strategies that drive traffic, generate leads,
            and convert prospects into loyal customers.
          </p>
        </RevealBlock>
      </section>

      {/* Marketing Analytics */}
      <section className="pts-section relative overflow-x-clip bg-[#071525]">
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Campaign Telemetry"
            theme="dark"
            rightLabel="Attribution & ROI"
          />
          <RevealBlock className="mb-12 text-center sm:mb-16">
            <h2 className="pts-section-title mb-4 text-[#F7F9FC]">Marketing Performance Dashboard</h2>
            <p className="pts-lead mx-auto text-[#C7D2DE]">
              Illustrative telemetry model demonstrating multi-channel tracking &amp; attribution
            </p>
          </RevealBlock>

          <div className="mb-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            <RevealBlock direction="left">
              <Card className="pts-glass-dark border-[#1E3A5F] bg-[#040A13]/90">
                <CardHeader>
                  <CardTitle className="pts-card-title text-[#F7F9FC]">Traffic &amp; Conversion Growth</CardTitle>
                  <CardDescription className="text-sm text-[#C7D2DE]">Monthly progression of key metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={growthData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#14283D" />
                      <XAxis dataKey="month" stroke="#C7D2DE" />
                      <YAxis stroke="#C7D2DE" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#040A13', 
                          border: '1px solid #1E3A5F',
                          color: '#F7F9FC'
                        }} 
                      />
                      <Line type="monotone" dataKey="traffic" stroke="#00D9FF" strokeWidth={3} />
                      <Line type="monotone" dataKey="leads" stroke="#35E6FF" strokeWidth={3} />
                      <Line type="monotone" dataKey="conversions" stroke="#C7D2DE" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </RevealBlock>

            <RevealBlock direction="right">
              <Card className="pts-glass-dark border-[#1E3A5F] bg-[#040A13]/90">
                <CardHeader>
                  <CardTitle className="pts-card-title text-[#F7F9FC]">Traffic Channel Distribution</CardTitle>
                  <CardDescription className="text-sm text-[#C7D2DE]">Source of website visitors</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={channelDistribution}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {channelDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#040A13', 
                          border: '1px solid #1E3A5F',
                          color: '#F7F9FC'
                        }} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </RevealBlock>
          </div>

          <RevealBlock>
            <Card className="pts-glass-dark border-[#1E3A5F] bg-[#040A13]/90">
              <CardHeader>
                <CardTitle className="pts-card-title text-[#F7F9FC]">Campaign Performance by Channel</CardTitle>
                <CardDescription className="text-sm text-[#C7D2DE]">Leads generated, cost invested, and ROI achieved</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={campaignData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#14283D" />
                    <XAxis dataKey="channel" stroke="#C7D2DE" />
                    <YAxis yAxisId="left" stroke="#C7D2DE" />
                    <YAxis yAxisId="right" orientation="right" stroke="#C7D2DE" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#040A13', 
                        border: '1px solid #1E3A5F',
                        color: '#F7F9FC'
                      }} 
                    />
                    <Bar yAxisId="left" dataKey="leads" fill="#0077B6" name="Leads Generated" />
                    <Bar yAxisId="right" dataKey="roi" fill="#00D9FF" name="ROI %" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </RevealBlock>
        </div>
      </section>

      {/* Services & Results */}
      <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-t border-[#14283D]">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Growth Capabilities"
            theme="dark"
            rightLabel="Measurable Acquisition"
          />
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="pts-section-title mb-6 text-[#F7F9FC]">Digital Marketing Services</h2>
              <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {services.map((service, index) => (
                  <StaggerItem key={index}>
                    <Card className="pts-glass-dark h-full border-[#1E3A5F] bg-[#071525] transition-colors hover:border-[#00D9FF]/60">
                      <CardHeader>
                        <service.icon className="mb-2 h-8 w-8 text-[#00D9FF]" />
                        <CardTitle className="pts-card-title text-[#F7F9FC]">{service.title}</CardTitle>
                        <CardDescription className="text-sm text-[#C7D2DE]">{service.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            <RevealBlock direction="right">
              <h3 className="pts-subsection-title mb-6 text-[#F7F9FC]">Targeted Outcomes</h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 shrink-0 text-[#00D9FF]" />
                    <span className="text-[#C7D2DE]">{benefit}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/appointment"
                className="pts-btn-cyan mt-8 min-h-[44px]"
              >
                Start Marketing Campaign
              </Link>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pts-section relative overflow-x-clip border-t border-[#14283D] bg-[#071525]">
        <AmbientCyanField intensity="subtle" />
        <RevealBlock className="pts-container relative z-10 text-center">
          <h2 className="pts-section-title mb-4 text-[#F7F9FC]">Ready to Accelerate Your Growth?</h2>
          <p className="pts-lead mx-auto mb-8 text-[#C7D2DE]">
            Launch data-driven marketing campaigns that deliver measurable results and ROI.
          </p>
          <Link
            to="/appointment"
            className="pts-btn-cyan min-h-[44px]"
          >
            Get Marketing Strategy
          </Link>
        </RevealBlock>
      </section>
    </Layout>
  );
};

export default DigitalMarketingDetail;
