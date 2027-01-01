import type { IUniform } from 'three'

/** metres: x to the right, y up, z towards the back of the hall is negative */
export type Point = [number, number, number]
export type Uniforms = Record<string, IUniform<any>>
/** something with named parts that are filled in while it is built */
export type Dict<T = any> = Record<string, T>
/** a list of values handed on one by one, for functions that want them so */
export type Args = [any, any, any]
