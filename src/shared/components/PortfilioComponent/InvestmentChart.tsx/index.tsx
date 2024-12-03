import React from 'react';
import ApexCharts from 'react-apexcharts';
import { ApexOptions } from 'apexcharts'; // Import ApexOptions

type InvestmentChartProps = {
  series: number[];
  labels: string[];
  width?: number;
  height?: number;
  responsiveBreakpoint?: number;
};

const InvestmentChart: React.FC<InvestmentChartProps> = ({
  series,
  labels,
  width = 380,
  height = 380,
  responsiveBreakpoint = 480,
}) => {
  // Set options with type ApexOptions
  const options: ApexOptions = {
    series: series,
    chart: {
      type: 'pie', // Specify the type explicitly
      width: width,
    },
    labels: labels,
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

  return <ApexCharts options={options} series={series} type="pie" height={height} />;
};

export default InvestmentChart;
