import express from 'express'
import sysInfo, { cpu } from 'systeminformation'
const Router = express.Router()

Router.get('/', async (req, res) => {
    const cpuUsage = await sysInfo.currentLoad()
    const cpuTemperature = await sysInfo.cpuTemperature()
    const cpuInfo = await sysInfo.cpu()
    const mem = await sysInfo.mem()
    const diskSize = await sysInfo.fsSize()
    const localPartitionDisk = diskSize.find(part => part.mount === '/')
    const processes = await sysInfo.processes()

    // get top process
    const processesList = processes.list
    const processesFound = []
    processesList.forEach(process => {
        const processIndex = processesFound.findIndex(p => p.name === process.name)
        if (processesFound[processIndex]) {
            processesFound[processIndex].cpu += process.cpu
        } else {
            processesFound.push({
                name : process.name,
                cpu : process.cpu
            })
            }
        }
    )
    const topProcesses = processesFound
        .filter(process => (!(process.name == "ps") && !(process.name == "")))
        .sort((a, b) => b.cpu - a.cpu)
        .slice(0,5)
        .map(process => ({
                name : process.name,
                cpu : process.cpu.toFixed(1)
            }
        ))
    return res.json({
        'cpuUsage' : cpuUsage,
        'cpuTemperature' : cpuTemperature,
        'cpuInfo' : cpuInfo,
        'memory' : mem,
        'disk' : localPartitionDisk,
        'processes' : topProcesses
    })
})

export default Router