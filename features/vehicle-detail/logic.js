import { hasMpg } from "../../domain/vehicles.js";

export function efficiencyBand(vehicle) {
  if (!vehicle || !hasMpg(vehicle)) return "N/A";
  const { mpg } = vehicle;
  if (mpg >= 100) return "A+";
  if (mpg >= 60) return "A";
  if (mpg >= 50) return "B";
  if (mpg >= 40) return "C";
  return "D";
}

export const findVehicle = (vehicles, id) => vehicles.find((v) => v.id === id) ?? null;
