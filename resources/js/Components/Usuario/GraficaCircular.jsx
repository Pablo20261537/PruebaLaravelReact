import React from 'react'
import { LabelList, Pie, PieChart } from 'recharts';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { ChartContainer, ChartTooltip,ChartTooltipContent } from '../ui/chart';



export const GraficaCircular = ({usuarios}) => {

    const activos = usuarios.filter(usuario => usuario.activo === 0).length;

    const inactivo = usuarios.filter(usuario => usuario.activo === 1).length;


    // console.log("Activos -- ", activos);
    // console.log("Inactivos -- ", inactivo);
    
    const data= [{
        estado: "Activos",
        cantidad: activos,
        fill:"var(--color-activos)"
    },{
         estado: "Inactivos",
        cantidad: inactivo,
        fill:"var(--color-inactivos)"
    }]

    const chartConfig = {
  activos: {
    label: "Activos",
    color: "#800080",
  },
  inactivos: {
    label: "Inactivos",
    color: "#ef4444",
  },
} 
  return (

    <div>
    
    <Card size='sm' className="mx-auto w-full max-w-xs"> 
        {/* lassName={"flex flex-col"}> */}
        <CardHeader className={"items-center pb-0"}>
            <CardTitle>Relación usuarios activos e inactivos</CardTitle>
            <CardDescription>Grafica hecha con shadcn y recharts</CardDescription>
        </CardHeader>
        <CardContent className={"flex-1 pb-0"}>
            <ChartContainer config={chartConfig} className={"mx-auto aspect-square max-h-[250px] [&_.recharts-text]:fill-background"}>
                <PieChart>
                    <ChartTooltip content={<ChartTooltipContent nameKey="cantidad" hideLabel />}/>
                    <Pie data={data} dataKey="cantidad" nameKey={"estado"}>
                    <LabelList
                dataKey="estado"
                className="fill-background"
                // stroke="none"
                // fontSize={12}
                // formatter={(value) =>
                //   chartConfig[value as keyof typeof chartConfig]?.label
                // }
              />
                        
                    </Pie>
                </PieChart>
            </ChartContainer>
        </CardContent>
        <CardFooter className={"flex-col gap-2 text-sm"}>
             <div className="flex items-center gap-2 leading-none font-medium">
          Usuarios activos en la tabla
        </div>
        </CardFooter>

    </Card>

    </div>
  )
}

export default GraficaCircular;