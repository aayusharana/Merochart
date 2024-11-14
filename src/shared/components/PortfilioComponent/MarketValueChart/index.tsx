import React from 'react';
import ApexCharts from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

type MarketValueChartProps = {
    series: number[];
    labels: string[];
    width?: number;
    height?: number;
    responsiveBreakpoint?: number;
    startAngle?: number;
    endAngle?: number;
};

const MarketValueChart: React.FC<MarketValueChartProps> = ({
    series,
    labels,
    width = 380,
    height = 380,
    responsiveBreakpoint = 480,
    startAngle = -90,
    endAngle = 270,
}) => {
    const options: ApexOptions = {
        series: series,
        chart: {
            type: 'donut',
            width: width,
        },
        plotOptions: {
            pie: {
                startAngle: startAngle,
                endAngle: endAngle,
            },
        },
        fill: {
            type: 'gradient',
        },
        labels: labels,
        dataLabels: {
            enabled: false,
        },
        legend: {
            formatter: (val: string, opts: any) => {
                return `${val} - ${opts.w.globals.series[opts.seriesIndex]}`;
            },
        },
        responsive: [
            {
                breakpoint: responsiveBreakpoint,
                options: {
                    chart: {
                        width: 200,
                    },
                    legend: {
                        position: 'bottom',
                    },
                },
            },
        ],
    };

    return <ApexCharts options={options} series={series} type="donut" height={height} />;
};

export default MarketValueChart;
