<template>
    <div>
        <div class="card bg-light-gray mb-1" v-show="flag.show_filter">
            <div class="card-body">
                <div class="row">
                    <div class="col">
                        <h5>Search Filter</h5>
                    </div>
                </div>
                <div class="form-row mt-1">
                    <div class="col-md-2">
                        <treeselect v-model="search.academic_year_id" :options="yearList" placeholder="Select Academic year" autocomplete="off"/>
                    </div>
                    <!-- <div class="col-md-2">
                        <treeselect v-model="search.intake_year" :options="yearList" id="year_id" placeholder="Select Year" autocomplete="off"/>
                    </div>
                    <div class="col-md-2">
                        <treeselect v-model="search.account_manager_id" :options="treeselect_uni_users" id="supervisor_id" placeholder="Account Manager" autocomplete="off"/>
                    </div> -->
                    <div class="col text-right">
                        <button class="btn btn-primary mr-50" @click="searchData()"><i data-feather='search'></i> Search</button>
                        <button class="btn btn-outline-danger" @click="ClearSearchData()"><i data-feather='x'></i> Clear</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="card wait_me_list_data">
            <div class="card-body p-0">
                <div class="row p-2">
                    <div class="col-md-6">
                        <h3>Finance Report</h3>
                    </div>
                    <div class="col-md-6 d-flex justify-content-end">
                        <div style="width: 365px;" class="mr-1 form-group row justify-content-end">
                            <label for="intake_id" class="col-sm-4 col-form-label">Select Intake</label>
                            <div class="col-sm-7 p-0">
                                <treeselect v-model="search.intake_id" :options="intakeList" id="intake_id" placeholder="Select Intake" autocomplete="off"/>
                            </div>
                        </div>
                        <a :href="download_url" download v-tooltip="'Download to excel'" class="mr-1">
                          <i class="fa fa-cloud-download text-uclan font-size-30" aria-hidden="true"></i>
                        </a>
                        <div>
                          <!-- <button type="button" @click="toggle_filter()" class="btn btn-secondary btn-sm waves-effect waves-float waves-light"><i data-feather='filter'></i></button> -->
                        </div>
                    </div>
                </div> 

                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr >
                              <!-- <th class="px-1 align-middle">SL</th> -->
                              <th class="px-1 align-middle">Agent Code</th>
                              <th class="px-1 align-middle">Agent Name</th>
                              <th class="px-1 align-middle">Surname</th>
                              <th class="px-1 align-middle">Forename </th>
                              
                              <th class="px-1 align-middle">Applicant ID</th>
                              <!-- <th class="px-1 align-middle">Nationality</th> -->
                              <th class="px-1 align-middle">Level of Study</th>
                            
                              <th class="px-1 align-middle">Department</th>
                                <th class="px-1 align-middle">Course Title</th>
                                <th class="px-1 align-middle">Tuition Fee (GBP)</th>
                              
                              <th class="px-1 align-middle" width="136">Commission %</th>
                              <th class="px-1 align-middle">Commission Amount (£)</th>
                            </tr>
                        </thead>
                        <tbody v-if="listData && listData.length > 0">
                            <tr v-for="(item, index) in listData" :key="index">
                                <!-- <td class="px-1" v-html="index + pagination.slOffset"></td> -->
                                <td class="px-1">
                                    <span v-html="item.agent_code"></span>
                                </td>
                                <td>
                                    <span v-html="item.agent_name"></span>
                                </td>
                                <td>
                                    <span v-html="item.last_name"></span>
                                </td>
                              
                                <td>
                                    <span v-html="item.first_name"></span>
                                </td>
                               
                                <td>
                                    <span v-html="item.applicant_id"></span> <br>
                                    <span style="font-size:10px" v-if="item.ucas_id">UCAS ID: {{item.ucas_id}}</span>
                                </td>
                                
                                 <td>
                                    <span v-html="item.course_name"></span>
                                </td>
                                <td>
                                    <span v-html="item.department_name"></span>
                                </td>
                                <!-- <td>
                                    <span v-html="item.country_name"></span>
                                </td> -->
                                 <td>
                                    <span v-html="item.course_of_study_name"></span>
                                </td>
                              
                                 <td class="text-right pr-1">
                                    <span v-html="item.total_tuition_fee"></span>
                                </td>
                              
                               
                               

                               
                                <td class="text-right pr-1">
                                    <span v-html="item.commission_percentage"></span>
                                </td>
                                <td class="text-right pr-1">£<span v-html="item.commission"></span></td>


                                <!-- <td>
                                    <span @click="gotoAgentProfilePage(item)" class="badge badge-pill badge-light-primary hand" v-html="item.agent_code"></span>
                                </td>
                                <td class="text-center">
                                    <span v-html="float2(item.student_count)"></span>
                                </td>
                                <td class="text-right">
                                    &#163; <span v-html="float2(item.total_tuition_fee)"></span>
                                </td>
                                <td class="text-right">
                                    &#163; <span v-html="float2(item.total_commission)"></span>
                                </td>
                                <td class="text-center">
                                    <span v-html="`${float2(item.contribution)}%`"></span>
                                </td> -->
                            </tr>
                        </tbody>
                        <tbody v-else>
                            <tr>
                                <th colspan="11" class="text-center">
                                    <span v-if="listData === null">Processing...</span>
                                    <span v-else>
                                    <i
                                        class="fa fa-exclamation-triangle text-danger"
                                        aria-hidden="true"
                                    ></i>
                                    Found no finance data.
                                    </span>
                                </th>
                            </tr>
                        </tbody>
                        <!-- <tfoot v-if="listData && listData.length > 0">
                            <tr>
                              <th class="px-1 text-center" colspan="3">Grand Total = </th>
                              <th class="text-center"><span v-html="float2(grandTotal.student)"></span></th>
                              <th class="text-right">&#163; <span v-html="float2(grandTotal.fees)"></span></th>
                              <th class="text-right">&#163; <span v-html="float2(grandTotal.commission)"></span></th>
                              <th class="text-center"><span v-html="`${grandTotal.commission > 0 ? '100' : '0'}%`"></span></th>
                            </tr>
                        </tfoot> -->
                    </table>

                      <b-pagination
                        class="mt-1 mr-1"
                        align="right"
                        v-model="pagination.currentPage"
                        pills
                        :per-page="pagination.perPage"
                        :total-rows="pagination.totalRows"
                        @input="searchData"
                        >
                    </b-pagination>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import feather from "feather-icons";
import Treeselect from '@riophae/vue-treeselect';
import Hashids from 'hashids';
import { BPagination} from 'bootstrap-vue-next';
export default {
  name: "AgentWiseReport",
  metaInfo: {
      titleTemplate:' %s | Agent Report'
  },
  components: {
    Treeselect,
    BPagination
    //BDropdown,
    //BDropdownItem,
    // UserCheckIcon,
  },
  data: () => {
    return {
      grandTotal: null,
      listData: null,
      territoryList: [],
      intakeList: [],
      flag: {
        show_filter: false,
      },
      search: {
          academic_year_id: null,
          territory_id: null,
          agent_name: '',
          agent_code: '',
          start_date: '',
          intake_month: null,
          intake_year: null,
          intake_id: null,
          account_manager_id: null,
          tab: 'finance_wise',
      },
      monthList: [],
    //   yearList: [],
      treeselect_uni_users: [],
      download_url:'#',
    };
  },
  watch: {
    'search.intake_id': function () {
        this.getListData()
    },
  },
  methods: {
    // onChangeData: function(intake_id) {
    //     console.log(intake_id)
    //     console.log('Ruhul')
    //     this.getListData()
    // },
    gotoAgentProfilePage: function (item) {
        if (this.permission_check('agent_profile')) {
            let routeData = this.$router.resolve({name: 'AgentProfile', params: { id: this.hash_id(item.agent_company_id) }});
            window.open(routeData.href, '_blank');
        }
    },
    gotoAgentWiseStudentListPageClTab: function (item) {
        if(this.permission_check('confirmed_list')) {
            let routeData = this.$router.resolve({ name: 'AgentWiseStudentList', params: { 
                id: this.hash_id(item.list_id),
                intake_id: this.hash_id(item.intake_id),
                active_tab: 'three',
            }})
            window.open(routeData.href, '_blank');
        }
    },
    toggle_filter : function(){
        this.flag.show_filter=!this.flag.show_filter;
    },
    ClearSearchData () {
        this.search = {
            academic_year_id: null,
            territory_id: null,
            agent_name: '',
            agent_code: '',
            start_date: '',
            intake_month: null,
            intake_year: null,
            // intake_id: null,
            account_manager_id: null,
            tab: 'agent_wise',
        }
        this.getIntakeList()
        this.getListData()
    },
    async searchData() {
      this.getListData();
    },
    gotoDisputeStudentListPage: function (item) {
      if (this.permission_check("intake_wise_agents")) {
        this.$router.push({
          name: "DisputedStudentListByIntake",
          query: { intake_id: this.hash_id(item.id) },
        });
      }
    },
    getListData: async function () {
      var ref = this;
      var jq = ref.jq();
      try {
        // const params = Object.assign({}, this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage });
        // const params = Object.assign({}, this.search);

         const params = Object.assign({}, { page: this.pagination.currentPage, per_page: this.pagination.perPage }, this.search)
        console.log('params', params)
        ref.wait_me(".wait_me_list_data");
        var res = await jq.get(ref.url("api/v1/uni/ajax/get_report_list_for_finance"), params);
        this.listData = res.data.report_list.data
        this.grandTotal = res.data.grand_total
         this.paginationData(res.data.report_list)
        this.gen_download_url();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },
    getIntakeList: async function () {
        var ref=this;
        var jq=ref.jq();

        try {
            var res = await jq.get(ref.url('api/v1/uclan/ajax/get_intake_list'));
            this.intakeList = res.data.list.map(item => {
                return {
                    id: item.id,
                    label: item.name,
                }
            })
            if (res.data.list && res.data.list.length) {
                const intakeObj = res.data.list.find(item => item.confirmed_student_exist == true)
                if (intakeObj) {
                    this.search.intake_id = intakeObj.id
                }
            }
        } catch (err) {
            ref.alert(ref.err_msg(err), 'error');
        }
    },
    getMonthYearData: async function(){

        var ref=this;
        var jq=ref.jq();
        var url=ref.url('api/v1/university/ajax/mulitiple_uni_agent_student_import_init_data');

        try{
            var res=await jq.get(url);
            this.monthList = res.data.months;
            // this.yearList = res.data.years;

        } catch (err){
            ref.alert(ref.err_msg(err), 'error');
        }

    },
    getUsersList: async function () {
        var ref=this;
        var jq=ref.jq();
        var res = await jq.get(ref.url('api/v1/university/ajax/get_uni_users_list'));
        if (res.data.usersList && res.data.usersList.length) {
            this.treeselect_uni_users = res.data.usersList.map((row)=>{
                return {
                    id: row.id,
                    label: row.name
                }
            });
        }
    },
    getTerritoryList: async function () {
        var ref=this;
        var jq=ref.jq();
        var res = await jq.get(ref.url('api/v1/university/ajax/get_active_territory_list_data'));
        this.territoryList = res.data.list.map(item => {
            return {
                id: item.id,
                label: item.name
            }
        })
    },
    gen_download_url: function () {
        var ref=this;
        var jq=this.jq();
        var hash_ids  = new Hashids('sams_pay_export_hash_salt', 30);
        var institute_id = ref.auth_user.institute_id;
        this.download_url = ref.url('download/download_account_manager_school_course_finance_report_list/'+hash_ids.encode(institute_id));
        this.search.auth_id = ref.auth_user.id
        var search_query = jq.param(this.search)
        this.download_url += '?' + search_query

    },
  },
  computed: {
    store_countries: function () {
      return this.$store.state.site.countries;
    },
    treeselect_countries: function () {
      return this.store_countries.map((each) => {
        return {
          id: each.id,
          label: each.name,
        };
      });
    },
  },
  created: function () {
    this.setup_urls();
  },
  mounted: function () {
    feather.replace();
    this.getIntakeList();
    this.getMonthYearData()
    this.getUsersList()
    this.getTerritoryList()
    this.getListData();
  },
};
</script>

