/* eslint-disable @typescript-eslint/no-unused-vars */
declare namespace NeedMiniprogramGlass.Tool {
  type Pick<T, K extends keyof T> = {
    [P in K]: T[P]
  }

  type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>

  type Required<T> = {
    [P in keyof T]-?: T[P]
  }

  type Partial<T> = {
    [P in keyof T]?: T[P]
  }

  type AnyData = any
}
