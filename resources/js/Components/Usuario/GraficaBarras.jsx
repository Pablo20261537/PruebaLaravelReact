import React from 'react'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { Card,CardContent,CardDescription,CardFooter,CardHeader,CardTitle } from '../ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '../ui/chart'

export const GraficaBarras = ({usuarios}) => {

const data = usuarios.reduce((acc, { edad }) => {
  const existente = acc.find(item => item.edad === edad);

  if (existente) {
    existente.cantidad++;
  } else {
    acc.push({ edad, cantidad: 1 });
  }

  return acc;
}, [])
.sort((a,b) => a.edad-b.edad); //ordenar de menor a mayor

// console.log(data);

const chartConfig = {
    edad: {
        label: "Cantidad",
        color: "#0028B3"
    }
}


  return (
    <div>
        <Card size='sm' className="mx-auto w-full max-w-xs">
            <CardHeader>
                <CardTitle>Ponderación edades de usuarios PRUEBAS DE CAMBIO</CardTitle>
                <CardDescription>Prueba de FastAPI y Shadcn</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <BarChart accessibilityLayer data={data}>
                        <CartesianGrid vertical={false}/>
                        <XAxis
                        dataKey={"edad"}
                        /> 
                    
                        <YAxis
                        dataKey={"cantidad"}
                        allowDecimals={false}
                        />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel/>}/>
                        <Bar dataKey="cantidad"  radius={8}   fill="var(--color-edad)"/>
                    </BarChart>
                </ChartContainer>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          Edades de los usuarios 
        </div>
        </CardFooter>
        
        </Card>

    </div>
  )
  
}

export default GraficaBarras