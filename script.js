const CyberPunkTrigger = document.getElementById('CyberPunkAdded')
const CyberPunkToast = document.getElementById('CyberPunkToast')

const EldenRingTrigger = document.getElementById('EldenRingAdded')
const EldenRingToast = document.getElementById('EldenRingToast')

const StrayTrigger = document.getElementById('StrayAdded')
const StrayToast = document.getElementById('StrayToast')

if (CyberPunkTrigger) {
  const toastBootstrap = bootstrap.Toast.getOrCreateInstance(CyberPunkToast)
  CyberPunkTrigger.addEventListener('click', () => {
    toastBootstrap.show()
  })
}

if (EldenRingTrigger) {
  const toastBootstrap = bootstrap.Toast.getOrCreateInstance(EldenRingToast)
  EldenRingTrigger.addEventListener('click', () => {
    toastBootstrap.show()
  })
}

if (StrayTrigger) {
  const toastBootstrap = bootstrap.Toast.getOrCreateInstance(StrayToast)
  StrayTrigger.addEventListener('click', () => {
    toastBootstrap.show()
  })
}