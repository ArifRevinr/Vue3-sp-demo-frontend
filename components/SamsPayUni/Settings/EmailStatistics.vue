<template>
    <section class="component-data-list ">
        <main-layout>
 
            <div class="content-header row">
                <div class="content-header-left col-md-9 col-12 mb-2">
                    <div class="row breadcrumbs-top">
                        <div class="col-12">
                            <!-- <h2 class="content-header-title float-left mb-0">Email</h2> -->
                            <h5 class="content-header-title float-left mt-50">Email</h5>
                            <div class="breadcrumb-wrapper">
                                <ol class="breadcrumb">
                                    <li class="breadcrumb-item"><router-link to="/">Dashboard</router-link></li>
                                    <li class="breadcrumb-item"><router-link to="/settings/marketing-suite-list">Email Campaign List</router-link></li>
                                    <li class="breadcrumb-item active" v-html="email_info.campaign_name"></li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div class="card wait_me">
                <div class="card-header d-block">
                    <div class="row">
                        <div class="col-6 col-md-6">
                            <h3>Email Statistics</h3>
                            <small @click="getStatusWiseEmailLog()" class="cursor-pointer badge badge-pill badge-light-primary mr-1" v-html="'Total - ' + count_data.total_count"></small>
                            <small @click="getStatusWiseEmailLog('sent')" class="cursor-pointer badge badge-pill badge-light-success mr-1" v-html="'Sent - ' + count_data.total_sent"></small>
                            <small @click="getStatusWiseEmailLog('opened')" class="cursor-pointer badge badge-pill badge-light-primary mr-1" v-html="'Opened - ' + count_data.total_opened"></small>
                            <small @click="getStatusWiseEmailLog('list_visited')" class="cursor-pointer badge badge-pill badge-light-info mr-1" v-html="'Link visited - ' + count_data.total_link_visited"></small>
                            <small @click="getStatusWiseEmailLog('bounced')" class="cursor-pointer badge badge-pill badge-light-danger mr-1" v-html="'Bounce - ' + count_data.total_bounced"></small>
                            <small @click="getStatusWiseEmailLog('spam')" class="cursor-pointer badge badge-pill badge-light-danger mr-1" v-html="'Spam - ' + count_data.total_spam_complaint"></small>
                        </div>
                    </div>
                </div>

                <div class="card-body p-0">
                    <div class="table-responsive">
                        <table class="table table-hover">
                            <thead>
                                <tr>
                                    <th width="2%" class="px-1 align-middle">SL</th>
                                    <th class="px-1" width="12%">Email Status</th>
                                    <th class="px-1" width="12%">Agent</th>
                                    <th class="px-1" width="18%">Email Address</th>
                                    <th class="px-1" width="12%">Sent At</th>
                                    <th class="px-1" width="12%">Opened At</th>
                                    <th class="px-1" width="12%">Link Visited At</th>
                                    <th class="px-1" width="12%">Bounce At</th>
                                    <!-- <th class="px-1" width="10%">Updated At</th> -->
                                </tr>
                            </thead>
                            <tbody v-if="email_data_list && email_data_list.length > 0">
                                <tr v-for="(item, index) in email_data_list" :key="index">
                                    <td class="px-1" v-html="index + pagination.slOffset"></td>
                                    <td class="px-1">

                                        <span v-if="item.status == 'sent'" class="badge badge-pill badge-light-success">Sent</span>
                                        <span v-if="item.status == 'opened'" class="badge badge-pill badge-light-primary">Opened</span>
                                        <span v-if="item.status == 'link_visited'" class="badge badge-pill badge-light-info">Link Visited</span>
                                        <span v-if="item.status == 'bounced'" class="badge badge-pill badge-light-danger">Bounce</span>
                                        <span v-if="item.status == 'spam_complaint'" class="badge badge-pill badge-light-danger">Spam</span>
                                        <span v-if="item.status == 'pending'" class="badge badge-pill badge-light-warning">Pending</span>
                                    </td>
                                    <td class="px-1" v-html="cn(item,'agent_company.name','-')"></td>
                                    <td class="px-1" v-html="item.email"></td>
                                    <td class="px-1"> <span v-if="item.sent_at" v-html="dDateTime(item.sent_at)"></span></td>
                                    <td class="px-1"> <span v-if="item.opened_at" v-html="dDateTime(item.opened_at)"></span></td>
                                    <td class="px-1"> <span v-if="item.link_visited_at" v-html="dDateTime(item.link_visited_at)"></span></td>
                                    <td class="px-1"> <span v-if="item.bounced_at" v-html="dDateTime(item.bounced_at)"></span></td>
                                    <!-- <td class="px-1"> <span v-if="item.updated_at" v-html="dDate(item.updated_at)"></span></td> -->
                                </tr>
                            </tbody>
                            <tbody v-else>
                                <tr>
                                    <th colspan="8" class="text-center">
                                        <span v-if="email_data_list === null" >Processing...</span>
                                        <span v-else >
                                            <i class="fa fa-exclamation-triangle text-danger" aria-hidden="true"></i>
                                            Found no agent data.
                                        </span>
                                    </th>
                                </tr>
                            </tbody>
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
        </main-layout>
    </section>
    </template>
    
    <script>
    import MainLayout from '../MainLayout.vue';
    import { BFormCheckbox } from 'bootstrap-vue-next'
    import swal from 'bootstrap-sweetalert';
    import { BPagination, BModal } from 'bootstrap-vue-next';
    
    export default{
        name: 'MarketingSuiteAddAndUpdate',
        components:{
            MainLayout,
            BFormCheckbox,
            BPagination,
            BModal
        },
        data:()=>{
            return {
                email_data_list: [],
                batch_email_id: 0,
                count_data: {
                    total_count:0,
                    total_sent:0,
                    total_opened:0,
                    total_link_visited:0,
                    total_bounced:0,
                    total_spam_complaint:0
                },
                email_info: {},
                status:'',
            };
        },
        computed: {

        },
        methods:{
            async searchData () {
                const status = this.status
                this.get_batch_email_recipients(this.batch_email_id)
            },
            get_batch_email_recipients: async function (batch_email_id) {
                var ref=this;
                const status = ref.status
                var jq=ref.jq();
                this.email_data_list=[];
                try {
                    ref.wait_me('.wait_me');

                    const params = Object.assign({
                        page: this.pagination.currentPage,
                        per_page: this.pagination.perPage,
                        id: batch_email_id,
                        status:status
                    });

                    var res = await jq.get(ref.url('api/v1/uni/ajax/get_batch_email_recipients'), params);
                    this.email_data_list = res.data.list.data
                    console.log(this.email_data_list)
                    this.count_data = res.data.count_data
                    this.email_info = res.data.email_info
                    this.paginationData(res.data.list)
                } catch (err) {
                    ref.alert(ref.err_msg(err), 'error');
                }
                finally {
                    ref.wait_me('.wait_me', 'hide');
                }
            },
            getStatusWiseEmailLog: async function (status) {
                this.status = status;
                this.get_batch_email_recipients(this.batch_email_id)

            }
        },
        created () {
            this.setup_urls();
            const status = this.status
            this.batch_email_id = this.hash_id(this.$route.params.id, false)[0];
            if (this.batch_email_id) {
                this.get_batch_email_recipients(this.batch_email_id);
            } else {
                this.$router.push("/settings/marketing-suite-list");
            }
        },
        watch: {

        },
        mounted: function(){

        }
    }
    </script>
    
    <style scoped>

    
    </style>