// Dados das aeronaves (10 registros)
const aircraftData = [
  {
    id: 1,
    prefixo: "PT-ABC",
    modelo: "Boeing 737-800",
    tripulacao: 189,
    dataFab: "2018-05-15",
    foto: "public/boeing-737.jpg",
    status: "operacional",
  },
  {
    id: 2,
    prefixo: "PT-DEF",
    modelo: "Airbus A320",
    tripulacao: 180,
    dataFab: "2019-08-22",
    foto: "public/airbus-a320.jpg",
    status: "operacional",
  },
  {
    id: 3,
    prefixo: "PT-GHI",
    modelo: "Embraer E195",
    tripulacao: 146,
    dataFab: "2020-03-10",
    foto: "public/embraer-e195.jpg",
    status: "manutencao",
  },
  {
    id: 4,
    prefixo: "PT-JKL",
    modelo: "Boeing 777-300ER",
    tripulacao: 450,
    dataFab: "2017-11-30",
    foto: "public/boeing-777.jpg",
    status: "operacional",
  },
  {
    id: 5,
    prefixo: "PT-MNO",
    modelo: "Airbus A350-900",
    tripulacao: 350,
    dataFab: "2021-02-18",
    foto: "public/airbus-a350.jpg",
    status: "inativa",
  },
  {
    id: 6,
    prefixo: "PT-PQR",
    modelo: "Cessna Citation X",
    tripulacao: 12,
    dataFab: "2016-09-05",
    foto: "public/cessna-citation.jpg",
    status: "operacional",
  },
  {
    id: 7,
    prefixo: "PT-STU",
    modelo: "Bombardier Global 7500",
    tripulacao: 19,
    dataFab: "2022-01-12",
    foto: "public/bombardier-global.jpg",
    status: "manutencao",
  },
  {
    id: 8,
    prefixo: "PT-VWX",
    modelo: "Gulfstream G650",
    tripulacao: 18,
    dataFab: "2019-06-25",
    foto: "public/gulfstream-g650.jpg",
    status: "operacional",
  },
  {
    id: 9,
    prefixo: "PT-YZA",
    modelo: "Embraer Phenom 300",
    tripulacao: 11,
    dataFab: "2020-10-08",
    foto: "public/embraer-phenom.jpg",
    status: "inativa",
  },
  {
    id: 10,
    prefixo: "PT-BCD",
    modelo: "Airbus A380",
    tripulacao: 850,
    dataFab: "2015-12-20",
    foto: "public/airbus-a380.jpg",
    status: "operacional",
  },
]

// Função para formatar data
function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString("pt-BR")
}

// Função para formatar status
function formatStatus(status) {
  const statusConfig = {
    operacional: {
      text: "Operacional",
      class: "status-operational",
      icon: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
               <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
               <polyline points="22,4 12,14.01 9,11.01"/>
             </svg>`
    },
    inativa: {
      text: "Inativa",
      class: "status-inactive",
      icon: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
               <circle cx="12" cy="12" r="10"/>
               <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
             </svg>`
    },
    manutencao: {
      text: "Manutenção",
      class: "status-maintenance",
      icon: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
               <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
             </svg>`
    }
  }
  
  const config = statusConfig[status] || statusConfig.operacional
  return `<span class="status-badge ${config.class}">${config.icon}${config.text}</span>`
}

// Função para carregar dados na tabela
function loadTableData() {
  const tableBody = document.getElementById("tableBody")
  tableBody.innerHTML = ""

  aircraftData.forEach((aircraft) => {
    const row = document.createElement("tr")
    row.innerHTML = `
            <td>${aircraft.id}</td>
            <td><strong>${aircraft.prefixo}</strong></td>
            <td>${aircraft.modelo}</td>
            <td>${aircraft.tripulacao} pessoas</td>
            <td>${formatDate(aircraft.dataFab)}</td>
            <td>${formatStatus(aircraft.status)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-view" onclick="viewAircraft(${aircraft.id})">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                            <circle cx="12" cy="12" r="3"/>
                        </svg>
                        Visualizar
                    </button>
                    <button class="btn btn-edit" onclick="editAircraft(${aircraft.id})">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
                        </svg>
                        Alterar
                    </button>
                </div>
            </td>
        `
    tableBody.appendChild(row)
  })
}

// Função para visualizar aeronave
function viewAircraft(id) {
  const aircraft = aircraftData.find((a) => a.id === id)
  if (!aircraft) return

  // Atualizar título do modal
  const viewModalTitle = document.querySelector("#viewModal .modal-header h2")
  viewModalTitle.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>Detalhes da Aeronave`

  const modalBody = document.getElementById("viewModalBody")
  modalBody.innerHTML = `
        <div class="details-grid">
            <div class="detail-item">
                <div class="detail-label id-label">ID</div>
                <div class="detail-value">#${aircraft.id.toString().padStart(3, '0')}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label prefix-label">Prefixo</div>
                <div class="detail-value">${aircraft.prefixo}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label model-label">Modelo</div>
                <div class="detail-value">${aircraft.modelo}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label crew-label">Tripulação</div>
                <div class="detail-value">${aircraft.tripulacao} pessoas</div>
            </div>
            <div class="detail-item">
                <div class="detail-label date-label">Data de Fabricação</div>
                <div class="detail-value">${formatDate(aircraft.dataFab)}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label status-label">Status</div>
                <div class="detail-value">${formatStatus(aircraft.status)}</div>
            </div>
        </div>
        <div class="detail-item photo-item">
            <div class="detail-label photo-label">Foto da Aeronave</div>
            <div class="detail-value">
                <img src="${aircraft.foto}" alt="${aircraft.modelo}" loading="lazy">
            </div>
        </div>
    `

  document.getElementById("viewModal").style.display = "block"
}

// Função para fechar modal de visualização
function closeViewModal() {
  document.getElementById("viewModal").style.display = "none"
}

// Função para editar aeronave
function editAircraft(id) {
  const aircraft = aircraftData.find((a) => a.id === id)
  if (!aircraft) return

  // Atualizar título do modal
  const editModalTitle = document.querySelector("#editModal .modal-header h2")
  editModalTitle.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
  </svg>Alterar Aeronave`

  document.getElementById("editId").value = aircraft.id
  document.getElementById("editPrefixo").value = aircraft.prefixo
  document.getElementById("editModelo").value = aircraft.modelo
  document.getElementById("editTripulacao").value = aircraft.tripulacao
  document.getElementById("editDataFab").value = aircraft.dataFab
  document.getElementById("editStatus").value = aircraft.status

  // Mostrar imagem atual
  const editUploadArea = document.getElementById("editUploadArea")
  const editPreview = document.getElementById("editPreview")
  const editPreviewImg = document.getElementById("editPreviewImg")
  
  if (aircraft.foto && aircraft.foto !== "/boeing-737.jpg") {
    editPreviewImg.src = aircraft.foto
    editUploadArea.style.display = 'none'
    editPreview.style.display = 'block'
    currentImages.edit = aircraft.foto
  } else {
    editUploadArea.style.display = 'block'
    editPreview.style.display = 'none'
    currentImages.edit = null
  }

  document.getElementById("editModal").style.display = "block"
}

// Função para fechar modal de edição
function closeEditModal() {
  document.getElementById("editModal").style.display = "none"
  
  // Limpar imagem do modal de editar
  currentImages.edit = null
}

// Função para salvar edição
function saveEdit(event) {
  event.preventDefault()

  const id = Number.parseInt(document.getElementById("editId").value)
  const aircraftIndex = aircraftData.findIndex((a) => a.id === id)
  const tripulacao = Number.parseInt(document.getElementById("editTripulacao").value)

  // Validar tripulação
  if (tripulacao < 10 || tripulacao > 900) {
    showErrorMessage("A tripulação deve ter entre 10 e 900 pessoas!")
    return
  }

  if (aircraftIndex !== -1) {
    aircraftData[aircraftIndex] = {
      id: id,
      prefixo: document.getElementById("editPrefixo").value,
      modelo: document.getElementById("editModelo").value,
      tripulacao: tripulacao,
      dataFab: document.getElementById("editDataFab").value,
      status: document.getElementById("editStatus").value,
      foto: currentImages.edit || aircraftData[aircraftIndex].foto,
    }

    loadTableData()
    closeEditModal()

    // Feedback visual
    showSuccessMessage("Aeronave atualizada com sucesso!")
  }
}

// Função para abrir modal de nova aeronave
function openAddModal() {
  // Atualizar título do modal
  const addModalTitle = document.querySelector("#addModal .modal-header h2")
  addModalTitle.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>Nova Aeronave`

  // Limpar formulário
  document.getElementById("addForm").reset()
  
  // Definir data padrão como hoje
  const today = new Date().toISOString().split('T')[0]
  document.getElementById("addDataFab").value = today
  
  // Resetar área de upload
  const uploadArea = document.getElementById("uploadArea")
  const preview = document.getElementById("addPreview")
  uploadArea.style.display = 'block'
  preview.style.display = 'none'
  currentImages.add = null
  
  document.getElementById("addModal").style.display = "block"
}

// Função para fechar modal de nova aeronave
function closeAddModal() {
  document.getElementById("addModal").style.display = "none"
  
  // Limpar imagem do modal de adicionar
  removeImage('add')
}

// Função para salvar nova aeronave
function saveNewAircraft(event) {
  event.preventDefault()

  const prefixo = document.getElementById("addPrefixo").value.toUpperCase().trim()
  const modelo = document.getElementById("addModelo").value.trim()
  const tripulacao = parseInt(document.getElementById("addTripulacao").value)
  const dataFab = document.getElementById("addDataFab").value
  const status = document.getElementById("addStatus").value
  const foto = currentImages.add || "/boeing-737.jpg"

  // Validações
  if (!prefixo || !modelo || !dataFab) {
    showErrorMessage("Por favor, preencha todos os campos obrigatórios!")
    return
  }

  // Validar formato do prefixo (PT-XXX)
  const prefixoRegex = /^PT-[A-Z]{3}$/
  if (!prefixoRegex.test(prefixo)) {
    showErrorMessage("Prefixo deve estar no formato PT-XXX (ex: PT-ABC)")
    return
  }

  // Validar se o prefixo já existe
  const existingPrefixes = aircraftData.map(a => a.prefixo.toLowerCase())
  if (existingPrefixes.includes(prefixo.toLowerCase())) {
    showErrorMessage("Erro: Já existe uma aeronave com este prefixo!")
    return
  }

  // Validar tripulação
  if (tripulacao < 10 || tripulacao > 900) {
    showErrorMessage("A tripulação deve ter entre 10 e 900 pessoas!")
    return
  }

  // Validar data de fabricação (não pode ser futura)
  const fabricationDate = new Date(dataFab + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (fabricationDate > today) {
    showErrorMessage("A data de fabricação não pode ser futura!")
    return
  }

  // Gerar novo ID
  const newId = Math.max(...aircraftData.map(a => a.id)) + 1

  // Criar nova aeronave
  const newAircraft = {
    id: newId,
    prefixo: prefixo,
    modelo: modelo,
    tripulacao: tripulacao,
    dataFab: dataFab,
    status: status,
    foto: foto,
  }

  // Adicionar ao array
  aircraftData.push(newAircraft)

  // Recarregar tabela
  loadTableData()
  
  // Fechar modal
  closeAddModal()

  // Feedback visual
  showSuccessMessage(`Aeronave ${prefixo} adicionada com sucesso!`)
}

// Função para mostrar mensagem de sucesso
function showSuccessMessage(message) {
  // Criar elemento de notificação
  const notification = document.createElement("div")
  notification.className = "success-notification"
  notification.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22,4 12,14.01 9,11.01"/>
    </svg>
    ${message}
  `
  
  document.body.appendChild(notification)
  
  // Remover após 3 segundos
  setTimeout(() => {
    notification.classList.add("fade-out")
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

// Função para mostrar mensagem de erro
function showErrorMessage(message) {
  // Criar elemento de notificação de erro
  const notification = document.createElement("div")
  notification.className = "error-notification"
  notification.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="15" y1="9" x2="9" y2="15"/>
      <line x1="9" y1="9" x2="15" y2="15"/>
    </svg>
    ${message}
  `
  
  document.body.appendChild(notification)
  
  // Remover após 4 segundos (erro fica mais tempo)
  setTimeout(() => {
    notification.classList.add("fade-out")
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification)
      }
    }, 300)
  }, 4000)
}

// Função para aplicar máscara no prefixo
function applyPrefixMask(input) {
  let value = input.value.toUpperCase().replace(/[^A-Z]/g, '')
  
  if (value.length <= 2) {
    value = 'PT' + (value.length > 2 ? '-' : '')
  } else if (value.length <= 5) {
    value = 'PT-' + value.substring(2)
  } else {
    value = 'PT-' + value.substring(2, 5)
  }
  
  input.value = value
}

// Aplicar eventos quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
  // Máscara para o campo de prefixo no modal de adicionar
  const addPrefixoInput = document.getElementById('addPrefixo')
  if (addPrefixoInput) {
    addPrefixoInput.addEventListener('input', function() {
      applyPrefixMask(this)
    })
    
    addPrefixoInput.addEventListener('focus', function() {
      if (this.value === '') {
        this.value = 'PT-'
      }
    })
  }
})

// Fechar modal ao clicar fora
window.onclick = (event) => {
  const viewModal = document.getElementById("viewModal")
  const editModal = document.getElementById("editModal")
  const addModal = document.getElementById("addModal")

  if (event.target === viewModal) {
    closeViewModal()
  }
  if (event.target === editModal) {
    closeEditModal()
  }
  if (event.target === addModal) {
    closeAddModal()
  }
}

// Variáveis globais para armazenar imagens
let currentImages = {
  add: null,
  edit: null
}

// Função para lidar com upload de imagem
function handleImageUpload(input, previewId) {
  const file = input.files[0]
  const uploadArea = input.previousElementSibling
  const preview = document.getElementById(previewId)
  const previewImg = document.getElementById(previewId + 'Img')
  
  if (!file) return
  
  // Validar tipo de arquivo
  if (!file.type.startsWith('image/')) {
    showErrorMessage('Por favor, selecione apenas arquivos de imagem (PNG, JPG, JPEG)')
    input.value = ''
    return
  }
  
  // Validar tamanho do arquivo (5MB)
  if (file.size > 5 * 1024 * 1024) {
    showErrorMessage('A imagem deve ter no máximo 5MB')
    input.value = ''
    return
  }
  
  const reader = new FileReader()
  reader.onload = function(e) {
    // Armazenar a imagem em base64
    const mode = previewId.includes('add') ? 'add' : 'edit'
    currentImages[mode] = e.target.result
    
    // Mostrar preview
    previewImg.src = e.target.result
    uploadArea.style.display = 'none'
    preview.style.display = 'block'
    
    // Feedback visual
    uploadArea.classList.add('success')
    setTimeout(() => uploadArea.classList.remove('success'), 2000)
  }
  
  reader.onerror = function() {
    showErrorMessage('Erro ao carregar a imagem. Tente novamente.')
    input.value = ''
  }
  
  reader.readAsDataURL(file)
}

// Função para remover imagem
function removeImage(mode) {
  const uploadArea = document.getElementById(mode === 'add' ? 'uploadArea' : 'editUploadArea')
  const preview = document.getElementById(mode + 'Preview')
  const input = document.getElementById(mode + 'Foto')
  
  // Limpar dados
  currentImages[mode] = null
  input.value = ''
  
  // Mostrar área de upload novamente
  uploadArea.style.display = 'block'
  preview.style.display = 'none'
}

// Função para configurar drag and drop
function setupDragAndDrop() {
  const uploadAreas = [
    { element: document.getElementById('uploadArea'), input: document.getElementById('addFoto'), preview: 'addPreview' },
    { element: document.getElementById('editUploadArea'), input: document.getElementById('editFoto'), preview: 'editPreview' }
  ]
  
  uploadAreas.forEach(({ element, input, preview }) => {
    if (!element) return
    
    // Prevent default drag behaviors
    ;['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
      element.addEventListener(eventName, preventDefaults, false)
      document.body.addEventListener(eventName, preventDefaults, false)
    })
    
    // Highlight drop area when item is dragged over it
    ;['dragenter', 'dragover'].forEach(eventName => {
      element.addEventListener(eventName, () => element.classList.add('drag-over'), false)
    })
    
    ;['dragleave', 'drop'].forEach(eventName => {
      element.addEventListener(eventName, () => element.classList.remove('drag-over'), false)
    })
    
    // Handle dropped files
    element.addEventListener('drop', (e) => {
      const dt = e.dataTransfer
      const files = dt.files
      
      if (files.length > 0) {
        input.files = files
        handleImageUpload(input, preview)
      }
    }, false)
  })
}

function preventDefaults(e) {
  e.preventDefault()
  e.stopPropagation()
}

// Função para redimensionar imagem (otimização)
function resizeImage(file, maxWidth = 800, maxHeight = 600, quality = 0.8) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    
    img.onload = function() {
      // Calcular novas dimensões mantendo proporção
      let { width, height } = img
      
      if (width > height) {
        if (width > maxWidth) {
          height = (height * maxWidth) / width
          width = maxWidth
        }
      } else {
        if (height > maxHeight) {
          width = (width * maxHeight) / height
          height = maxHeight
        }
      }
      
      canvas.width = width
      canvas.height = height
      
      // Desenhar imagem redimensionada
      ctx.drawImage(img, 0, 0, width, height)
      
      // Converter para base64
      const resizedDataUrl = canvas.toDataURL('image/jpeg', quality)
      resolve(resizedDataUrl)
    }
    
    img.src = URL.createObjectURL(file)
  })
}

// Carregar dados ao iniciar a página
if (document.getElementById("tableBody")) {
  loadTableData()
  
  // Configurar drag and drop após carregar a página
  setTimeout(setupDragAndDrop, 100)
}
