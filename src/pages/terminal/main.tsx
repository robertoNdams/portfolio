// The order matters: each stylesheet overrides the previous one.
import '../../styles/sections.css'
import '../../styles/terminal.css'
import { mount } from '../../mount'
import { TerminalPage } from './TerminalPage'

mount(<TerminalPage />)
