/**
 * BrandPanel Component
 * Left side of the login page — logo, tagline, feature highlights.
 */

import React from 'react';

const features = [
    {
        title: 'Monitoring Real-time',
        description: 'Pantau kondisi lahan 24/7',
        iconBg: 'bg-green-100',
        iconColor: 'text-green-600',
    },
    {
        title: 'Otomasi Cerdas',
        description: 'Kontrol device secara otomatis',
        iconBg: 'bg-blue-100',
        iconColor: 'text-blue-500',
    },
    {
        title: 'Laporan Lengkap',
        description: 'Analisis performa farming',
        iconBg: 'bg-purple-100',
        iconColor: 'text-purple-500',
    },
];

const CheckIcon = ({ className }: { className?: string }) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={className}>
        <path d="M2 7L5.5 10.5L12 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const BrandPanel: React.FC = () => {
    return (
        <div className="flex flex-col gap-8 max-w-[400px]">

        {/* Logo */}
        <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-green-600/30">
                <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
                    <path d="M16 4C9.373 4 4 9.373 4 16s5.373 12 12 12 12-5.373 12-12S22.627 4 16 4Z" fill="white" fillOpacity="0.2"/>
                    <path d="M16 8c-1.5 3-4 5-7 6 0 5 3 9 7 10 4-1 7-5 7-10-3-1-5.5-3-7-6Z" fill="white"/>
                </svg>
            </div>
            <div>
                <div className="text-[36px] font-bold leading-[40px] tracking-[0px] text-gray-800">
                    Smart Eco Farming
                </div>
                <div className="text-[18px] font-normal leading-[28px] tracking-[0px] text-gray-400">
                    Smart Farming System
                </div>
            </div>
        </div>

        {/* Tagline */}
        <div>
            <h1 className="text-[24px] font-semibold leading-[32px] tracking-[0px] text-gray-800">
                Kelola Pertanian Anda dengan Teknologi IoT
            </h1>
            <p className="mt-3 text-[18px] font-normal leading-[28px] tracking-[0px] text-gray-500">
                Monitoring real-time, otomasi cerdas, dan analisis mendalam untuk meningkatkan produktivitas pertanian Anda.
            </p>
        </div>

        {/* Features */}
        <ul className="flex flex-col gap-3">
            {features.map((f) => (
            <li key={f.title} className="flex items-center gap-4 px-4 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <span className={`w-9 h-9 flex-shrink-0 rounded-xl flex items-center justify-center ${f.iconBg}`}>
                <CheckIcon className={f.iconColor} />
                </span>
                <div>
                <div className="text-sm font-semibold text-gray-800">{f.title}</div>
                <div className="text-xs text-gray-400 mt-0.5">{f.description}</div>
                </div>
            </li>
            ))}
        </ul>

        </div>
    );
};

export default BrandPanel;