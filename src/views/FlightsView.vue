<template>
  <div class="page-wrapper">
    <h1>🛫 Kayıtlı Uçuşlar</h1>

    <el-form :inline="true" :model="filters" class="filter-form">
      <!-- Filtre alanları (senin kodundaki gibi bırakıldı) -->
      <el-form-item label="Flight No">
        <el-input v-model="filters.flightNumber" placeholder="TK123" aria-label="Flight Number" />
      </el-form-item>

      <el-form-item label="Suffix">
        <el-input v-model="filters.suffix" placeholder="A, B, C..." aria-label="Suffix" />
      </el-form-item>

      <el-form-item label="Origin">
        <el-input v-model="filters.origin" placeholder="ISL" aria-label="Origin airport Code"/>
      </el-form-item>

      <el-form-item label="Destination">
        <el-input v-model="filters.destination" placeholder="SAW" aria-label="Destination airport code"/>
      </el-form-item>

      <el-form-item label="Airline">
        <el-input v-model="filters.airlineCode" placeholder="TK, LH..." aria-label="Airline code"/>
      </el-form-item>

<el-form-item label="Aircraft Reg.">
  <el-select
    v-model="filters.aircraftRegistration"
    placeholder="Choose Aircraft Registration | Aircraft Type"
    aria-label="Aircraft registration"
    filterable
    clearable
  >
    <el-option
      v-for="aircraft in aircraftOptions"
      :key="aircraft.id"
      :label="`${aircraft.registration} (${aircraft.aircraftType?.code ?? 'N/A'})`"
      :value="aircraft.registration"
    />
  </el-select>
</el-form-item>

      <el-form-item label="Status">
        <el-select v-model="filters.statusList" multiple placeholder="Select" aria-label="Flight Status">
          <el-option label="SCHEDULED" value="SCHEDULED" />
          <el-option label="BOARDING" value="BOARDING" />
          <el-option label="DELAYED" value="DELAYED" />
        </el-select>
      </el-form-item>

      <el-form-item label="Flight Category">
        <el-select v-model="filters.flightCategoryList" multiple placeholder="Select" aria-label="Flight Category">
          <el-option label="INTERNATIONAL" value="INTERNATIONAL" />
          <el-option label="DOMESTIC" value="DOMESTIC" />
        </el-select>
      </el-form-item>

      <el-form-item label="Travel Phase">
        <el-select v-model="filters.travelPhaseList" multiple placeholder="Select" aria-label="Travel Phase">
          <el-option label="ARRIVAL" value="ARRIVAL" />
          <el-option label="DEPARTURE" value="DEPARTURE" />
        </el-select>
      </el-form-item>

      <el-form-item label="Time Interval" aria-label="Time Interval">
        <el-date-picker
          v-model="filters.flightDateRange"
          type="daterange"
          start-placeholder="From"
          end-placeholder="To"
          format="YYYY-MM-DD"
        />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="resetToFirstPageAndSearch">Filtrele</el-button>
        <el-button @click="resetFilters">Temizle</el-button>
      </el-form-item>
    </el-form>

    <el-table
      :data="flights"
      style="width: 100%"
      stripe
      border
      class="flight-tables"
      v-loading="loading"
    >
      <el-table-column prop="flightNumber" label="Flight Number"  />
      <el-table-column prop="origin" label="Origin"  />
      <el-table-column prop="destination" label="Destination"  />
      <el-table-column prop="statusList" label="Status"  />
      <el-table-column prop="suffix" label="Suffix" />
      <el-table-column prop="flightDate" label="Date"  />
      <el-table-column prop="std" label="STD" />
      <el-table-column prop="sta" label="STA"  />
      <el-table-column prop="airlineCode" label="Airline"  />
     <el-table-column prop="aircraftRegistration" label="Aircraft Registration"  />
      <el-table-column prop="travelPhaseList" label="Phase"  />
      <el-table-column prop="flightCategoryList" label="Category"  />
    </el-table>

    <div class="mt-4 flex justify-end">
      <el-pagination
        v-model:current-page="uiPage"
        v-model:page-size="pageSize"
        :page-sizes="[5,10, 20, 50]"
        :total="totalItems"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="onSizeChange"
        @current-change="onPageChange"
      />
    </div>
   </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getFlightsFilter, getAircrafts } from '@/services/flightService'
import { ElMessage } from 'element-plus'

const flights = ref([])
const loading = ref(false)
const aircraftOptions = ref([])

// Element Plus pagination 1-based
const uiPage = ref(1)
const pageSize = ref(10)
const totalItems = ref(0)

const filters = reactive({
  flightNumber: '',
  suffix: '',
  origin: '',
  destination: '',
  airlineCode: '',
  aircraftRegistration: '',
  statusList: [],
  flightCategoryList: [],
  travelPhaseList: [],
  flightDateRange: []
})

function buildPayload () {
  const [from, to] = filters.flightDateRange || []

  return {
    flightNumber: filters.flightNumber || null,
    suffix: filters.suffix || null,
    origin: filters.origin || null,
    destination: filters.destination || null,
    airlineCode: filters.airlineCode || null,
    aircraftRegistration: filters.aircraftRegistration || null,
    statusList: filters.statusList.length > 0 ? filters.statusList : null,
    flightCategoryList: filters.flightCategoryList.length > 0 ? filters.flightCategoryList : null,
    travelPhaseList: filters.travelPhaseList.length > 0 ? filters.travelPhaseList : null,
    timeIntervalDTO: from && to
      ? {
          flightDateFrom: from,
          flightDateTo: to
        }
      : null,
    pageNumber: uiPage.value ?? -1,
    pageItemCount: pageSize.value
  }
}

async function fetchFilteredFlights () {
  loading.value = true
  try {
    const payload = buildPayload()
    const res = await getFlightsFilter(payload)
    const body = res.data

    flights.value = body?.data || []

    if (body?.pageable) {
      uiPage.value = (body.pageable.pageNumber ?? 0) + 1 // 🔹 1-based yapıyoruz
      pageSize.value = body.pageable.pageItemCount || pageSize.value
      totalItems.value = body.pageable.totalItemCount || 0
    }
  } catch (error) {
    console.error('Filtreli uçuşlar alınamadı:', error)
    ElMessage.error('Uçuşlar alınamadı')
  } finally {
    loading.value = false
  }
}

function onPageChange (page) {
  uiPage.value = page
  fetchFilteredFlights()
}

function onSizeChange (size) {
  pageSize.value = size
  uiPage.value = 1
  fetchFilteredFlights()
}

function resetToFirstPageAndSearch () {
  uiPage.value = 1
  fetchFilteredFlights()
}

function resetFilters () {
  filters.flightNumber = ''
  filters.suffix = ''
  filters.origin = ''
  filters.destination = ''
  filters.airlineCode = ''
  filters.aircraftRegistration = ''
  filters.statusList = []
  filters.flightCategoryList = []
  filters.travelPhaseList = []
  filters.flightDateRange = []
  resetToFirstPageAndSearch()
}

onMounted(async () => {
  try {
    // Aircraft verilerini backend’den çek
    const resAircraft = await getAircrafts()
    aircraftOptions.value = resAircraft.data
  } catch (error) {
    console.error('Aircraft verisi alınamadı:', error)
  }

  // İlk filtreli uçuşları fetch et
  fetchFilteredFlights()
})
</script>

<style scoped>
.flight-tables {
  width: 100%;
  overflow-x: auto;
  display: block;
}
.mt-4 { margin-top: 1rem; }
.flex { display: flex; }
.justify-end { justify-content: flex-end; }
</style>
