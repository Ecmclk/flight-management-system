<template>
  <el-form :model="form" :rules="rules" label-width="120px" class="flightForm"   ref="flightFormRef">
    <el-row :gutter="20">

      <!-- Sol Sütun -->
      <el-col :span="12">

        <el-form-item label="Flight Number" prop="flightNumber">
          <el-input v-model="form.flightNumber" placeholder="AA9999" aria-label="Flight Number" />
        </el-form-item>

        <el-form-item label="Origin" prop="origin">
          <el-autocomplete
            v-model="form.origin"
            :fetch-suggestions="fetchAirports"
            placeholder="Enter IATA Code"
            :debounce="300"
            aria-label="Origin"
          />
        </el-form-item>

        <el-form-item label="Destination" prop="destination">
          <el-autocomplete
            v-model="form.destination"
            :fetch-suggestions="fetchAirports"
            placeholder="Enter IATA Code"
            :debounce="300"
            aria-label="Destination"
          />
        </el-form-item>

        <el-form-item label="Status"  prop="status">
          <el-select v-model="form.status" placeholder="Choose Flight Status" aria-label="Flight Status">
            <el-option
              v-for="status in statuses"
              :key="status"
              :label="status"
              :value="status"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="Suffix" prop="suffix">
          <el-input v-model="form.suffix" placeholder="Enter a Suffix" aria-label="Flight Suffix" />
        </el-form-item>

        <el-form-item label="Airline" prop="airlineCode">
          <el-select v-model="form.airlineCode" placeholder="Choose an Airline" aria-label="Airline">
            <el-option
              v-for="airline in airlines"
              :key="airline.id"
              :label="`${airline.name} (${airline.iataCode})`"
              :value="airline.iataCode"
            />
          </el-select>
        </el-form-item>

  <el-form-item prop="aircraftRegistration">
  <template #label>
    <el-tooltip content="Aircraft Registration" placement="top">
      <span>Aircraft Reg.</span>
    </el-tooltip>
  </template>

  <el-select
    v-model="form.aircraftRegistration"
    placeholder="Choose Aircraft Registration | Aircraft Type"
    aria-label="Aircraft Registration"
  >
    <el-option
      v-for="plane in aircraft || []"
      :key="plane.id"
      :label="`Registration: ${plane.registration} | Type: ${plane.aircraftType?.code || 'N/A'}`"
      :value="plane.registration"
    />

  </el-select>
</el-form-item>
        <el-form-item prop="travelPhase">
          <template #label>
            <el-tooltip content="Travel Phase" placement="top">
              <span>Phase</span>
            </el-tooltip>
          </template>
          <el-select v-model="form.travelPhase" placeholder="Choose Travel Phase" aria-label="Travel Phase">
            <el-option
              v-for="phase in travelPhase"
              :key="phase"
              :label="phase"
              :value="phase"
            />
          </el-select>
        </el-form-item>

        <el-form-item prop="flightCategory">
          <template #label>
            <el-tooltip content="Flight Category" placement="top">
              <span>Category</span>
            </el-tooltip>
          </template>
          <el-select v-model="form.flightCategory" placeholder="Choose Flight Category" aria-label="Flight Category">
            <el-option
              v-for="category in flightCategories"
              :key="category"
              :label="category"
              :value="category"
            />
          </el-select>
        </el-form-item>

      </el-col>

      <!-- Sağ Sütun -->
      <el-col :span="12">
        <el-form-item label="Flight Date" prop="flightDate">
          <el-date-picker
            v-model="form.flightDate"
            type="date"
            placeholder="Pick a Flight Date"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            style="width: 100%"
            aria-label="Flight Date"
          />
        </el-form-item>

        <el-form-item label="STD" prop="std">
          <el-time-picker
            v-model="form.std"
            placeholder="Departure Time"
            format="HH:mm"
            value-format="HH:mm:ss"
            style="width: 100%"
            :disabled="stdDisabled"
            aria-label="Scheduled Time of Departure"
          />
        </el-form-item>

        <el-form-item label="STA" prop="sta">
          <el-time-picker
            v-model="form.sta"
            placeholder="Arrival Time"
            format="HH:mm"
            value-format="HH:mm:ss"
            style="width: 100%"
            :disabled="staDisabled"
            aria-label="Scheduled Time of Arrival"
          />
        </el-form-item>
      </el-col>
    </el-row>

    <el-form-item>
      <el-button type="primary" @click="submitForm" aria-label="Submit Flight Form">Save</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter, onBeforeRouteLeave } from 'vue-router'
import { createFlight, getAircrafts, getAirlines, getStatuses, getTravelPhase, getFlightCategory, getAirports } from '@/services/flightService'
import { useAuthStore } from '@/stores/auth'
const authStore = useAuthStore()

const router = useRouter()
const flightFormRef = ref(null)

// Form verisi
const form = ref({
  flightNumber: '',
  origin: '',
  destination: '',
  status: '',
  suffix: '',
  airlineCode: '',
  aircraftRegistration: '',
  travelPhase: '',
  flightCategory: '',
  flightType: '',
  flightDate: '',
  std: '',
  sta: ''
})

// Formun ilk hali (dirty check için)
const initialForm = ref({ ...form.value })
const isDirty = computed(() => JSON.stringify(form.value) !== JSON.stringify(initialForm.value))

onBeforeRouteLeave((to, from, next) => {
  if (authStore.isForceLogout) {
    // 🔹 Token dolduğu için logout oluyor, dirty check atlanacak
    next()
    return
  }

  if (isDirty.value) {
    const confirmLeave = window.confirm(
      'You have unsaved changes. Are you sure you want to leave?'
    )
    next(confirmLeave)
  } else {
    next()
  }
})
// STD ve STA alanlarının aktifliği
const stdDisabled = computed(() => form.value.travelPhase === 'ARRIVAL')
const staDisabled = computed(() => form.value.travelPhase === 'DEPARTURE')

watch(() => form.value.travelPhase, val => {
  if (val === 'ARRIVAL') form.value.std = ''
  if (val === 'DEPARTURE') form.value.sta = ''
})

// Validasyon kuralları
const rules = {
  flightNumber: [
    { required: true, message: 'Flight Number is required', trigger: 'blur' },
    { pattern: /^[A-Z]{2}\d{1,4}$/, message: 'Format: AA1234', trigger: 'blur' }
  ],
  origin: [
    { required: true, message: 'Origin is required', trigger: 'blur' },
    { pattern: /^[A-Z]{3}$/, message: 'Origin must be 3 letters (IATA code)', trigger: 'blur' }
  ],
  destination: [
    { required: true, message: 'Destination is required', trigger: 'blur' },
    { pattern: /^[A-Z]{3}$/, message: 'Destination must be 3 letters (IATA code)', trigger: 'blur' }
  ],
  status: [{ required: true, message: 'You must choose a status!', trigger: 'blur' }],
  suffix: [
    { required: true, message: 'Suffix is required', trigger: 'blur' },
    { pattern: /^[A-Z]{1}$/, message: 'Suffix must be 1 letter', trigger: 'blur' }
  ],
  airlineCode: [{ required: true, message: 'You must choose an airline!', trigger: 'blur' }],
  aircraftRegistration: [{ required: true, message: 'You must choose a registration!', trigger: 'blur' }],
  travelPhase: [{ required: true, message: 'You must choose a travel phase!', trigger: 'blur' }],
  flightCategory: [{ required: true, message: 'You must choose a flight category!', trigger: 'blur' }],
  flightDate: [{ required: true, message: 'You must choose a date!', trigger: 'blur' }],
  std: [{
    validator: (rule, value, callback) => {
      if (form.value.travelPhase === 'ARRIVAL') callback()
      else if (!value) callback(new Error('You must choose a departure time!'))
      else callback()
    },
    trigger: 'change'
  }],
  sta: [{
    validator: (rule, value, callback) => {
      if (form.value.travelPhase === 'DEPARTURE') callback()
      else if (!value) callback(new Error('You must choose an arrival time!'))
      else callback()
    },
    trigger: 'change'
  }]
}

// Dropdown verileri
const aircraft = ref([])
const airlines = ref([])
const statuses = ref([])
const travelPhase = ref([])
const flightCategories = ref([])

onMounted(async () => {
  try {
    const [resAircraft, resAirlines, resStatuses, resTravelPhase, resFlightCategory] = await Promise.all([
      getAircrafts(),
      getAirlines(),
      getStatuses(),
      getTravelPhase(),
      getFlightCategory()
    ])
    aircraft.value = resAircraft.data
    airlines.value = resAirlines.data
    statuses.value = resStatuses.data
    travelPhase.value = resTravelPhase.data
    flightCategories.value = resFlightCategory.data
  } catch (e) {
    console.error('Veriler alınamadı:', e)
  }
})

// Autocomplete için havalimanı arama
const fetchAirports = async queryString => {
  if (!queryString) return []
  try {
    const res = await getAirports(queryString)
    return res.data.map(a => ({ value: a.iataCode, label: `${a.iataCode} - ${a.name}` }))
  } catch (e) {
    console.error('Havalimanları alınamadı:', e)
    return []
  }
}

// Formu kaydet
const submitForm = async () => {
  if (!flightFormRef.value) return

  flightFormRef.value.validate(async (valid) => {
    if (!valid) {
      ElMessage({ message: 'Please fix validation errors before saving.', type: 'error', duration: 3000 })
      return
    }

    const payload = {
      flightNumber: form.value.flightNumber || null,
      origin: form.value.origin || null,
      destination: form.value.destination || null,
      status: form.value.status || null,
      suffix: form.value.suffix || null,
      airlineCode: form.value.airlineCode || null,
      aircraftRegistration: form.value.aircraftRegistration || null,
      travelPhase: form.value.travelPhase || null,
      flightCategory: form.value.flightCategory || null,
      flightType: form.value.flightType || null,
      flightDate: form.value.flightDate || null,
      std: form.value.std || null,
      sta: form.value.sta || null
    }

    try {
      await createFlight(payload)

      ElMessage({ message: 'Flight saved successfully!', type: 'success', duration: 3000 })

      form.value = {
        flightNumber: '',
        origin: '',
        destination: '',
        status: '',
        suffix: '',
        airlineCode: '',
        aircraftRegistration: '',
        travelPhase: '',
        flightCategory: '',
        flightType: '',
        flightDate: '',
        std: '',
        sta: ''
      }
      initialForm.value = { ...form.value }

      router.push('/flights')
    } catch (error) {
      ElMessage({ message: 'Failed to save flight. Please check your input.', type: 'error', duration: 4000 })
      console.error('Kaydetme hatası:', JSON.stringify(error.response?.data || error.message, null, 2))
    }
  })
}
</script>

<style scoped>
.flightForm {
  margin: 30px 15px 0 15px;
}
.tooltip-label {
  display: inline-block;
  margin-left: 100px;
  text-align: left;
}
</style>
