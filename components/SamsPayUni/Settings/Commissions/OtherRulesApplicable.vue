<template>
  <div class="card mt-2">
    <div class="card-header p-1 border-bottom">
      <h3>Other Rules Applicable <small>(Please contact SAMS Pay to make any changes to these Rules)</small></h3>
      
    </div>
    <div class="card-body p-0">
      <div class="table-responsive wait_me_table">
        <table class="table table-hover">
          <thead>
            <tr>
              <th>SL</th>
              <th>Type</th>
              <th class="text-center">Student Range</th>
              <th class="text-center">Commission Percentage</th>
              <th class="text-right">Commission Amount</th>
            </tr>
          </thead>
          <tbody v-if="listData && listData.length > 0">
            <tr v-for="(item, index) in listData" :key="index">
              <td v-html="index + 1"></td>
              <td>
                <span v-html="item.type_name"></span>
                <span v-if="item.commission_type == 'no_commission'" class="badge badge-pill badge-light-danger font-size-10 ml-50" v-html="'No Commission'"></span>
              </td>
              <td class="text-center">
                <div v-if="item.has_range">
                  <span v-if="item.type == 'medicine' && item.min_student > 5" v-html="`Above ${item.min_student}`"></span>
                  <span v-else-if="item.max_student" v-html="`${item.min_student} - ${item.max_student}`"></span>
                  <span v-else v-html="`Above ${item.min_student}`"></span>
                </div>
                <span v-else>-</span>
              </td>
              <td class="text-center">
                <span v-if="item.commission_type == 'percentage'" v-html="`${float2(item.commission_amount)}%`"></span>
                <span v-if="item.commission_type == 'no_commission'" v-html="`-`"></span>
              </td>
              <td class="text-right">
                <span v-if="item.commission_type == 'amount'" v-html="`${float2(item.commission_amount)}`"></span>
              </td>
            </tr>
          </tbody>
          <tbody v-else>
            <tr>
              <th colspan="4" class="text-center">
                <span v-if="listData === null">Processing...</span>
                <span v-else>
                  <i class="fa fa-exclamation-triangle text-danger" aria-hidden="true"></i>
                  Found no data.
                </span>
              </th>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: 'OtherRulesApplicable',
  props: [],
  data: () => {
    return {
      listData: null,
      exceptionalCommissionTypes: [
        {
          id: 'medicine',
          label: 'Medicine',
        },
        {
          id: 'aviation',
          label: 'Aviation',
        },
        {
          id: 'pre_sessional',
          label: 'Pre Sessional',
        },
        {
          id: 'returning',
          label: 'Returning',
        },
        {
          id: 'ceg',
          label: 'CEG',
        },
        {
          id: 'distance_learning',
          label: 'Distance Learning',
        },
        {
          id: 'returning_pg',
          label: 'Returning PG',
        },
        {
          id: 'level_pr',
          label: 'Level PR',
        },
        {
          id: 'retake',
          label: 'Retake',
        },
        {
          id: 'medicine_visa_only',
          label: 'Medicine Visa Only',
        },
        {
          id: 'visa_only',
          label: 'Visa Only',
        },
      ]
    }
  },
  methods: {
    getListData: async function () {
      console.log('this', this)
      var ref = this;
      var jq = ref.jq();
      try {
        ref.wait_me('.wait_me_table');
        var res = await jq.get(ref.url('api/v1/uclan/ajax/get_exceptional_commission_list'));
        if (res.data.list.length) {
          this.listData = res.data.list.map(item => {
            const exceptComTypeObj = this.exceptionalCommissionTypes.find(data => data.id == item.type)
            const objData = { 
              active: item.active == 1 ? true : false,
              type_name: exceptComTypeObj ? exceptComTypeObj.label : ''
            }
            return Object.assign({}, item, objData)
          })
        } else {
          this.listData = []
        }
      } catch (err) {
        ref.alert(ref.err_msg(err), 'error');
      }
      finally {
        ref.wait_me('.wait_me_table', 'hide');
      }
    },
  },
  created: async function () {
    this.setup_urls();
  },
  mounted() {
    this.getListData()
  }
}
</script>

<style>
</style>
