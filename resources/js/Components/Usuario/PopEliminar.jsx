import React from 'react'
import { router } from '@inertiajs/react'
import { Popover,PopoverContent,PopoverDescription,PopoverHeader,PopoverTitle,PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Label } from '../ui/label'
import { Trash2 } from 'lucide-react';


export const PopEliminar = ({usuario}) => {

const eliminarUsuario = () =>{
    // alert("Hola")
    //   const nuevoEstado = usuario.activo === 1 ? 0 : 1
    
            router.post(`/fastJWT/public/usuarios/${usuario.id_usuario}`,{
                _method: 'DELETE',
            })
    }


  return (
    <div>
 <Popover>
            <PopoverTrigger className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground">
                    <Trash2 className='text-red-400'/>
            </PopoverTrigger>
            <PopoverContent className={"w-64"} align='center'>
                <PopoverHeader>
                    <PopoverTitle>¿Eliminar al usuario? <p></p></PopoverTitle>
                    <PopoverDescription>
                        Eliminar al usuario: <strong>{usuario.nombre}</strong>
                    </PopoverDescription>
                </PopoverHeader>
                <Button  onClick={eliminarUsuario} >Aceptar</Button>


            </PopoverContent>
        </Popover>

            </div>
  )
}

export default PopEliminar;