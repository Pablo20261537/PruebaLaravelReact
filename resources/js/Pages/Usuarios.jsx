import React, {useState} from 'react'
import {router,useForm} from '@inertiajs/react';
import { Pen } from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from "@/components/ui/button"
import {Table,TableBody, TableCaption,TableCell,TableHead,TableHeader,TableRow,} from "@/components/ui/table"
import { Badge } from '@/components/ui/badge';
import GraficaCircular from '@/Components/Usuario/GraficaCircular';
import GraficaBarras from '@/Components/Usuario/GraficaBarras';
import CrearUsuario from '@/Components/Usuario/CrearUsuario';
import PopActivo from '@/Components/Usuario/PopActivo';
import PopEliminar from '@/Components/Usuario/PopEliminar';

export const Usuarios = ({usuarios}) => {
const [openCrear, setOpenCrear] = useState(false);
const [openStatus, setOpenStatus] = useState(false);


    const {data,setData,post,processing,errors,reset} =useForm({
        nombre: '',
    });
    // console.log(usuarios);
  return (

    <AuthenticatedLayout>

     <div>

                     <Button variant="destructive" onClick= {() => setOpenCrear(true)}>Abrir Usuario </Button>

             <CrearUsuario usuarios={usuarios} openCrear={openCrear} setOpenCrear={setOpenCrear}/>
         <h1>Usuarios</h1>
            
             {usuarios.length === 0 ?  (
                <p>No hay usuarios</p>
            ): (
                <div>
                <Table>
                    <TableCaption>Lista de usuarios de ejemplo de la API</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID del usuario</TableHead>
                            <TableHead>Nombre del usuario</TableHead>
                            <TableHead>Edad</TableHead>
                            <TableHead>Cargo</TableHead>
                            <TableHead>Activo</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {usuarios.map((usuario) =>(
                            <TableRow key={usuario.id_usuario}>
                                <TableCell>{usuario.id_usuario}</TableCell>
                                <TableCell>{usuario.nombre}</TableCell>
                                <TableCell>{usuario.edad}</TableCell>
                                <TableCell>{usuario.cargo}</TableCell>
                                {usuario.activo === 0 ? (
                                    <TableCell><Badge className={"bg-green-100 text-green-600"}>Activo</Badge></TableCell>
                                ): (
                                    <TableCell><Badge variant='destructive'>Inactivo</Badge></TableCell>
                                )} 
                                <TableCell>
                                        <PopActivo usuario={usuario}/>
                                </TableCell>
                                  <TableCell>
                                        <PopEliminar usuario={usuario}/>
                                </TableCell>
                            </TableRow>
                        ))}
                       
                    </TableBody>
                </Table>

            <GraficaBarras usuarios={usuarios}/>
            <GraficaCircular usuarios={usuarios}/>

            </div>
            )}
    </div>
        </AuthenticatedLayout>

  )
}

export default Usuarios;