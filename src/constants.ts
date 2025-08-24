import { FaBroom, FaTools, FaPaintRoller, FaBolt, FaTruckMoving, FaCouch } from "react-icons/fa";
import {IconType} from 'react-icons'
export interface Service  {
    title: string;
    description: string;
    icon: IconType;
}

export const services: Service[] = [
    {
        title: "Cleaning Services",
        description: "+300 services",
        icon: FaBroom,
    },
    {
        title: "Repair & Maintenance",
        description: "+250 services",
        
        icon: FaTools,
    },
    {
        title: "Painting & Renovation",
        description: "+100 services",
        icon: FaPaintRoller,
    },
    {
        title: "Electrical Services",
        description: "+300 services",
        icon: FaBolt,
    },
    {
        title: "Moving & Shifting",
        description: "+500 services",
        icon: FaTruckMoving,
    },
    {
        title: "Furniture Assembly",
        description: "+150 services",
        icon: FaCouch,
    },
]

