import { v4 as uuidv4 } from 'uuid';

// Partners Images
import partner_1 from '../assets/client-1.png';
import partner_2 from '../assets/client-1.png';
import partner_3 from '../assets/client-1.png';
import partner_4 from '../assets/client-1.png';
const partners = [
    {
        id: uuidv4(),
        image: partner_1
    },
    {
        id: uuidv4(),
        image: partner_2
    },
    {
        id: uuidv4(),
        image: partner_3
    },
    {
        id: uuidv4(),
        image: partner_4
    }
]

import expert_1 from '../assets/alamin.png';
const expertData = [
    {
        id: uuidv4(),
        image: expert_1
    },
    {
        id: uuidv4(),
        image: expert_1
    },
    {
        id: uuidv4(),
        image: expert_1
    },
    {
        id: uuidv4(),
        image: expert_1
    }
]



export {partners, expertData}