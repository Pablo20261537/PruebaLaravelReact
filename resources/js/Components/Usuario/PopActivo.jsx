import React from 'react'
import { router } from '@inertiajs/react'
import { Popover,PopoverContent,PopoverDescription,PopoverHeader,PopoverTitle,PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Label } from '../ui/label'
import { Pen } from 'lucide-react';

export const PopActivo = ({usuario}) => {

    const cambiarEstatus = () =>{
        const nuevoEstado = usuario.activo === 1 ? 0 : 1

        router.post(`/fastJWT/public/usuarios/${usuario.id_usuario}/estatus`,{
            _method: 'PUT',
            activo: nuevoEstado
        }
    );
};


  return (
    <div>
        <Popover>
            <PopoverTrigger className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground">
                    <Pen/>
            </PopoverTrigger>
            <PopoverContent className={"w-64"} align='center'>
                <PopoverHeader>
                    <PopoverTitle>¿Cambiar estatus del usuario? <p></p></PopoverTitle>
                    <PopoverDescription>
                        {usuario.activo === 0 ? (
                            <>Desactiva al usuario <strong>{usuario.nombre}</strong></>
                        ) : (
                            <>Activa al usuario <strong>{usuario.nombre}</strong></>
                        )}
                    </PopoverDescription>
                </PopoverHeader>
                <Button onClick={cambiarEstatus}>Aceptar</Button>


            </PopoverContent>
        </Popover>
    </div>
  )
  
}

export default PopActivo