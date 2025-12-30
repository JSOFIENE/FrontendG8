import { Component, ViewChild } from '@angular/core';

import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexTitleSubtitle,
} from 'ng-apexcharts';
import { MouvementService } from 'src/app/services/mouvement.service';
import { StorageService } from 'src/app/services/storage.service';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  title: ApexTitleSubtitle;
};

@Component({
  selector: 'app-chart-test',
  templateUrl: './chart-test.component.html',
  styleUrls: ['./chart-test.component.css'],
})
export class ChartTestComponent {
  @ViewChild('chart') chart: ChartComponent;
  public chartOptions: Partial<ChartOptions> | any;
  dateses: any;
  Bmvt: any;
  orderby: any;
  listeH :number[]= [];
  listeV :string[]= [];
  

  constructor(
    private mvtService: MouvementService,
    private storageService: StorageService
  ) {}

  ngOnInit(): void {
    let ses = this.storageService.currentSession;
    this.dateses = ses.dateses;
    this.orderby = 'desc';

    this.mvtService.ListeMvtPeriode(this.dateses, this.dateses).subscribe(
      (data) => {
        this.listeH = []
        this.listeV = []
        this.Bmvt = data;
        this.Bmvt.forEach((el:any) => {
          this.listeH.push(el.montant)  ;
          this.listeV.push(el.date_oper)  ;
        });
      
        if (this.listeH.length>0) {
          this.barchartInf(this.listeH,this.listeV)
        }
        this.sortBy('date_oper', 'asc');
      },
      (err) => {
        console.error(err);
      }
    );
  
  }

  barchartInf(listeH:number[],listeV :string[]){
      this.chartOptions = {
        series: [
          {
            name: 'Recette',
            data: listeH,
          },
        ],
        chart: {
          height: 350,
          type: 'bar',
        },
        title: {
          text: '',
        },
        xaxis: {
          categories: listeV,
        },
      };
    
  }


  sortBy(property: string, order: string) {
    this.Bmvt.sort((a: { [x: string]: number }, b: { [x: string]: number }) => {
      if (order == 'asc') {
        this.orderby = 'desc';

        return a[property] > b[property] ? 1 : -1;
      } else {
        this.orderby = 'asc';

        return a[property] < b[property] ? 1 : -1;
      }
    });
  }
}
