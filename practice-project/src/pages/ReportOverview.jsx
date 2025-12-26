import React from "react";
import AppBarCharts from "../components/AppGraphs/AppBarCharts";
import AppAreaChart from "../components/AppGraphs/AppAreaChart";
import AppPieChartGraph from "../components/AppGraphs/AppPieChart";
import ProductTable from "../components/ProductTable";


// {/* <div className="grid 
//                   grid-cols-1          /* ✅ mobile: 1 column */
//                   sm:grid-cols-2       /* ✅ tablet: 2 columns */
//                   lg:grid-cols-3       /* ✅ desktop: 3 columns */
//                   gap-6 p-6 md:p-10"></div> */}


const ReportOverview = () => {
  return (
    <div className="text-white bg-black">
      {/* <AppBarCharts /> */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3   gap-6 p-10">
        <div className="col-span-1 bg-gray-800  md:col-span-2 min-h-[350px] rounded-lg">  
          <AppAreaChart />
        </div>
        <div className="col-span-1  min-h-[350px] rounded-lg">
          
             <AppPieChartGraph />
        </div>
        <div className="col-span-3  min-h-[350px] rounded-lg w-full">
         <div className="p-6 bg-gray-900 min-h-screen  rounded-lg w-full">
           <ProductTable />
         </div>
        </div>
        <div className="col-span-1  min-h-[350px] rounded-lg">
          {/* <AppBarCharts /> */}
        </div>
        <div className="col-span-1  min-h-[350px] rounded-lg">
          {/* <AppBarCharts /> */}
        </div>
        <div className="col-span-1  md:col-span-2  min-h-[350px] rounded-lg">
          {/* <AppBarCharts /> */}
        </div>
      </div>
    </div>
  );
};

export default ReportOverview;
