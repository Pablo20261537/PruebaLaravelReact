import React from 'react'
import {router,useForm} from '@inertiajs/react';
import {Dialog,DialogContent,DialogHeader,DialogTitle,DialogTrigger,DialogDescription,DialogFooter,DialogClose} from "../ui/dialog";
import { Button } from '../ui/button';
import { Field, FieldDescription, FieldGroup, FieldLabel,FieldLegend, FieldSeparator,FieldSet } from '../ui/field';
import { Select,SelectContent,SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';

import { Label } from '../ui/label';
export const CrearUsuario = ({usuarios, openCrear,setOpenCrear}) => {
  const {data,setData,post,processing,errors,reset} =useForm({
        nombre: '',
        edad: '',
        // cargo: 'Jefe',
    });

const addUser = (e) =>{

    console.log("DATA QUE SE MANDA --> ", data);

  post('/fastJWT/public/usuarios', {
            onSuccess: () => {
                reset();
                // setOpenCrear(false);
            },
        });
}
    

    const months = [
  { label: "MM", value: null },
  { label: "01", value: "01" },
  { label: "02", value: "02" },
  { label: "03", value: "03" },
  { label: "04", value: "04" },
  { label: "05", value: "05" },
  { label: "06", value: "06" },
  { label: "07", value: "07" },
  { label: "08", value: "08" },
  { label: "09", value: "09" },
  { label: "10", value: "10" },
  { label: "11", value: "11" },
  { label: "12", value: "12" },
]

console.log("USUARIOS EN MODAL ",   usuarios);

  return (
    <div>
    <Dialog open={openCrear} onOpenChange={setOpenCrear}>
        {/* <DialogTrigger render={<Button variant="outline">Open Dialog</Button>} /> */}
        <DialogContent className="sm:max-w-sm">
             <form onSubmit={addUser}>

          <DialogHeader>
            <DialogTitle>Añadir Usuario</DialogTitle>
            {/* <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription> */}
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="nombre">Nombre del usuario</Label>
              <Input id="nombre" name="nombre" placeholder="Usuario..." value={data.nombre} onChange={(e) => setData('nombre',e.target.value)} />
            </Field>
            <Field>
              <Label htmlFor="edad">Edad</Label>
              <Input id="edad" name="edad" type="number" placeholder="Edad..." value={data.edad} onChange={(e) => setData('edad',Number(e.target.value))} />
            </Field>

            <Field>
             <FieldLabel htmlFor="cargos">
             Cargo
             </FieldLabel>
             <Select items={months}>
             <SelectTrigger id="cargos">
                <SelectValue />
                </SelectTrigger>
                    <SelectContent>
                     <SelectGroup>
                        {usuarios.map((user) => (
                          <SelectItem key={user.cargo} value={user.cargo}>
                            {user.cargo}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">Save changes</Button>
          </DialogFooter>
                  </form>
        </DialogContent>
    </Dialog>

    </div>
  )
}

export default CrearUsuario;