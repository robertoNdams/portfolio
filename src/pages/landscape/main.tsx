// The order matters: each stylesheet overrides the previous one.
import '../../styles/sections.css'
import '../../styles/terminal.css'
import '../../styles/landscape.css'
import { mount } from '../../mount'
import { LandscapePage } from './LandscapePage'

mount(<LandscapePage />)
