import React from 'react';
import { IgrDataChart, IgrCategoryXAxis, IgrNumericYAxis, IgrColumnSeries } from 'igniteui-react-charts';

import './App.css';

type SalesResult = {
  name: string,
  result: number,
}

const salesResults: SalesResult[] = [
  { name: "茂木", result: 874 },
  { name: "滝沢", result: 318 },
  { name: "東海林", result: 673 },
  { name: "丸山", result: 654 },
  { name: "長谷川", result: 835 },
  { name: "松山", result: 1548 },
  { name: "沢村", result: 1056 },
  { name: "神保", result: 677 },
  { name: "木田", result: 579 },
  { name: "勝田", result: 850 }
]

const formatLabel = function(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function App() {
  return (
    <div className="my_chart_wrapper">
      <IgrDataChart
        width='100%' height='400px'>
        <IgrCategoryXAxis
          name="xAxis"
          dataSource={salesResults}
          label="name"
          title="担当者"
          gap="0.2">
        </IgrCategoryXAxis>
        <IgrNumericYAxis
          name="yAxis"
          minimumValue="0"
          maximumValue="2000"
          interval="200"
          title="成績 (単位: 百万円)"
          titleLeftMargin="10"
          formatLabel={formatLabel}>
        </IgrNumericYAxis>
        <IgrColumnSeries
          name="columnSeries1"
          title="2022 年 6 月度"
          xAxisName='xAxis' yAxisName='yAxis'
          dataSource={salesResults}
          valueMemberPath='result'>
        </IgrColumnSeries>
      </IgrDataChart>
    </div>
  );
}

export default App;
