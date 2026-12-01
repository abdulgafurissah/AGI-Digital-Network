import React from 'react';
import { Code2, LineChart, Megaphone, Laptop, BrainCircuit, Globe } from 'lucide-react';

const services = [
    {
        icon: <Code2 size={32} />,
        title: "Software Development",
        desc: "Custom web and mobile applications built with the latest technologies for scalability and performance.",
        color: "blue"
    },
    {
        icon: <Megaphone size={32} />,
        title: "Digital Marketing",
        desc: "Data-driven marketing strategies including SEO, PPC, and social media to amplify your brand presence.",
        color: "purple"
    },
    {
        icon: <LineChart size={32} />,
        title: "Market Research",
        desc: "In-depth competitor analysis, customer insights, and trend forecasting to guide your decisions.",
        color: "cyan"
    },
    {
        icon: <Laptop size={32} />,
        title: "Business Solutions",
        desc: "Digital transformation consultancy to streamline operations and enhance productivity.",
        color: "green"
    },
    {
        icon: <BrainCircuit size={32} />,
        title: "AI Integration",
        desc: "Leveraging artificial intelligence to automate workflows and provide predictive analytics.",
        color: "orange"
    },
    {
        icon: <Globe size={32} />,
        title: "Global Strategy",
        desc: "Helping your business expand into new markets with localized digital strategies.",
        color: "indigo"
    }
];

const Services = () => {
    return (
        <section id="services" className="section-padding services-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Our <span className="gradient-text">Expertise</span></h2>
                    <p className="section-subtitle">Driving growth through innovation and intelligence.</p>
                </div>

                <div className="services-grid">
                    {services.map((item, index) => (
                        <div key={index} className="service-card glass-panel">
                            <div className={`service-icon icon-${item.color}`}>
                                {item.icon}
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
