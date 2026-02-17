const { contextBridge } = require('electron')

contextBridge.exposeInMainWorld('api', {
  // later we can add file system functions here
})
