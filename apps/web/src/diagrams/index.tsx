import type { ComponentType } from "react";
import { ParkingDistances } from "./parking";
import { SET_A } from "./set-a";
import { SET_B } from "./set-b";
import { SET_C } from "./set-c";
import { StoppingDistance } from "./speed";

/** Diagrams by lesson card: "<topic id>.<card index>". Each one draws only what that card's rules say. */
export const DIAGRAMS: Record<string, ComponentType> = {
  "parking.1": ParkingDistances,
  "speed.4": StoppingDistance,
  ...SET_A,
  ...SET_B,
  ...SET_C,
};
