<template>
<section class="region-list">
    <main-layout>

        <div class="row">
            <div class="col-md-6 col-6 mb-2">
                <div class="row breadcrumbs-top">
                    <div class="col-12">
                        <!-- <h5 class="content-header-title float-left mb-0">Manage Agent</h5> -->
                        <h5 class="content-header-title float-left mt-50">Import Agencies</h5>
                        <div class="breadcrumb-wrapper">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><router-link to="/">Dashboard</router-link></li>
                                <li class="breadcrumb-item active"><router-link to="/agency-list">Manage Agent</router-link></li>
                                <li class="breadcrumb-item active"><router-link to="/add-new-agent">Add Agent</router-link></li>
                                <li class="breadcrumb-item active">Import Agencies</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-6 col-6 text-right">
                <router-link to="/agency-list" class="btn btn-outline-primary mr-1">Go Back</router-link>
                <router-link to="/add-new-agent" class="dt-button btn btn-primary btn-add-record mr-1">Add Agent Manually</router-link>
            </div>
        </div>

            <!-- <div class="content-header row">
                <div class="content-header-left col-md-6 col-12 mb-2">
                    <div class="row">
                        <div class="col-12">
                            <h2 class="content-header-title">Add Agency</h2>
                        </div>
                    </div>
                </div>
                 <div class="content-header-right text-md-right col-md-6 col-12 d-md-block d-none">
                    <div class="form-group breadcrumb-right">
                        <router-link to="/agency-list" class="btn btn-outline-primary mr-1">Go Back</router-link>
                        <router-link to="/add-new-agent" class="dt-button btn btn-primary btn-add-record mr-1">Add Agent Manually</router-link>
                    </div>
                </div>
            </div> -->
            <div class="content-body">
                 <!-- Dropzone section start -->
                <section id="dropzone-examples"> 

                    <div class="row">
                        <div class="col-12">
                            <div class="card" v-show="!excelFileImported">
                                <div class="card-header">
                                    <h4 class="card-title">Add Multiple Agents Through EXCEL File Upload</h4>
                                    <!-- <a :href="url('static/agent_company_upload_file_sample.xlsx')" download>
                                        Download a sample EXCEL format
                                    </a> -->
                                </div>
                                <div class="card-body">
                                    <div class="row">

                                        <div class="col-6 guideline_div">
                                            <div class="row">
                                                <div class="card">
                                                    <div class="card-body">
                                                        <h4 class="card-title m-0">Guidelines:</h4>
                                                    </div>
                                                    <div class="card-body">
                                                        <p class="card-text">1.<a :href="url('static/agent_company_upload_file_sample.xlsx')"> Click here to download the sample excel file</a>.</p>
                                                        <p class="card-text">2. Insert territory from <router-link to="/settings/territory-list" target="_blank">Territory List</router-link></p>
                                                        <p class="card-text">3. Fill up the file</p>
                                                        <p class="card-text">4. Reupload the completed file</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-6">
                                            <button @click="clearDropzone()" id="clear-dropzone" class="btn btn-outline-primary mb-1">
                                                <i data-feather="trash" class="mr-25"></i>
                                                <span class="align-middle">Clear Dropzone</span>
                                            </button>
                                            <vue-dropzone 
                                                ref="agent_list_upload_dropzone"
                                                class="dropzone dropzone-area"
                                                id="dpz-remove-all-thumb"
                                                @vdropzone-success="vsuccess"
                                                @vdropzone-error="verror"
                                                :uploadMultiple=false
                                                :duplicateCheck=false
                                                :useCustomSlot=true
                                                :options="dropzone_configs"
                                                >
                                                <div class="dropzone-custom-content">
                                                    <h1 class="dropzone-custom-title text-primary">Click to upload.</h1>
                                                    <h2 class="dropzone-custom-title text-primary">Maximum 500 rows</h2>
                                                </div>
                                            </vue-dropzone>
                                        </div>

                                    </div>

                                </div>
                            </div>
                            <div class="card wait_me_to_process" v-show="excelFileImported">
                                <!-- <div class="card-header">
                                    <h4 class="card-title">Email already exist</h4>
                                </div> -->
                                <div class="card-body p-0">
                                    <!-- <div v-for="(item, index) in importedList" :key="index">
                                        <p><span class="badge badge-dark" v-if="item.duplicate_item == 1">{{ item.email }}</span></p>
                                    </div> -->
                                    <button @click="excelFileImported = false" class="btn btn-primary m-1 pull-right">Back To New Upload</button>
                                    <div class="table-responsive">
                                        <table class="table table-hover">
                                            <thead>
                                                <tr>
                                                    <th>Sl. No.</th>
                                                    <th>Agent Code</th>
                                                    <th class="text-center">Country</th>
                                                    <th>Agent Name</th>
                                                    <th>Commission Contact Email</th>
                                                    <!-- <th>Mobile</th> -->
                                                    <th>Contact Person Info</th>
                                                    <th class="text-center">Primary Territory</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr v-for="(item, index) in importedList" :key="index">
                                                    <td v-html="index + 1"></td>
                                                    <td>
                                                        <span v-html="item.agent_code"></span>
                                                        <i v-if="!item.agent_code" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Banner code missing'"></i>
                                                    </td>
                                                    <td class="text-center">
                                                        <span v-if="item.country_name" v-html="item.country_name"></span>
                                                        <i v-else class="fa fa-exclamation-triangle text-warning" v-tooltip="'Country name missing'"></i>
                                                    </td>
                                                    <td>
                                                        <span v-html="item.name"></span>
                                                        <i v-if="!item.name" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Name missing'"></i>
                                                    </td>
                                                    <td>
                                                        <span v-html="item.email"></span>
                                                        <i v-if="!item.email" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Email missing'"></i>
                                                        <i v-if="item.duplicate_item == 1" title="This email or banner code already exist!" class="fa fa-clone text-danger ml-1" aria-hidden="true"></i>
                                                    </td>
                                                    <!-- <td v-html="'+' + item.calling_code  + item.agent_mobile"></td> -->
                                                    <td>
                                                        <span v-html="item.contact_person"></span>
                                                        <i v-if="!item.contact_person" class="fa fa-exclamation-triangle text-warning" v-tooltip="'contact person missing'"></i><br>
                                                        <span v-if="item.contact_number" v-html="'+' + item.calling_code + item.contact_number"></span>
                                                        <i v-if="!item.contact_number" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Contact number missing'"></i><br>
                                                        <span v-html="item.contact_email"></span>
                                                        <i v-if="!item.contact_email" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Contact email missing'"></i>
                                                    </td>
                                                    <td class="text-center">
                                                        <span v-if="item.territory_name" v-html="item.territory_name"></span>
                                                        <i v-else class="fa fa-exclamation-triangle text-warning" v-tooltip="'Terrritory name missing'"></i>                                                        
                                                    </td>
                                                    <td>

                                                        <button v-tooltip="'Edit'"  @click="editAgent(item, index)" class="btn btn-outline-primary btn-sm mr-25">
                                                            <i class="fa fa-edit" aria-hidden="true"></i>
                                                        </button>
                                                        <button v-tooltip="'Delete'" @click="deleteItem(index)" class="btn btn-outline-danger btn-sm">
                                                            <i class="fa fa-trash" aria-hidden="true"></i>
                                                        </button>

                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                        <button @click="processToUploadData(importedList)" class="btn btn-success mb-2 pull-right">Process To Upload Data</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> 

                </section> 
            </div>
            
            
            <div class="row" v-if="this.editItem">
            <div class="col-md-6 col-lg-7"></div>
            <div id="agent-form-sidebar" class="col-md-6 col-lg-5">
                <sidebar-form 
                    :show_sidebar="show_modal_form"
                    v-on:toggle-sidebar="toggle_modal_form()"
                    title="Edit Agent Information"
                    >
                    <div class="mb-1">
                        <h5 class="">
                            <span class="align-middle">Edit Agent</span>
                        </h5>
                    </div>
                    <div class="flex-grow-1 wait_me_edit_form">

                        <div class="form-row">
                            <div class="col">
                                <label for="">Agent Code <span class="text-danger">*</span></label>
                                <input type="text" class="form-control" placeholder="Enter agent code" v-model="editItem.agent_code"/>
                            </div>
                            <div class="col">
                                <label for="">Agent Country <span class="text-danger">*</span></label>
                                <treeselect v-model="editItem.country_id" :options="treeselect_countries" placeholder="Select Country" id="country_id" autocomplete="off"/>
                            </div>
                        </div>

                        <div class="form-row mt-1">
                            <div class="col">
                                <label for="">Agent Name <span class="text-danger">*</span></label>
                                <input type="text" class="form-control" placeholder="Enter agent name" v-model="editItem.name"/>
                            </div>
                            <div class="col">
                                <label for="">Commission Contact Email <span class="text-danger">*</span></label>
                                <input type="text" class="form-control" placeholder="Enter agent email" v-model="editItem.email"/>
                            </div>
                        </div>

                        <div class="border rounded p-1 mt-2">
                            <h6 class="border-bottom pb-25">Agent Contacts</h6>
                            <div class="form-row">
                                <div class="col">
                                    <label for="">Contact Person</label>
                                    <input type="text" class="form-control" placeholder="Enter contact person" v-model="editItem.contact_person"/>
                                </div>
                                <div class="col">
                                    <label for="">Contact Email</label>
                                    <input type="text" class="form-control" placeholder="Enter contact email" v-model="editItem.contact_email"/>
                                </div>
                                <div class="col">
                                    <label for="">Contact Number</label>
                                    <input type="text" class="form-control" placeholder="Enter contact name" v-model="editItem.contact_number"/>
                                </div>
                            </div>
                        </div>

                        <div class="border rounded p-1 mt-2">
                            <h6 class="border-bottom pb-25">Agent Territory & Agreement</h6>
                            <div class="form-row">
                                <div class="col">
                                    <label for="">Territory</label>
                                    <treeselect v-model="editItem.territory_id" :options="list.territories" placeholder="Select territory" autocomplete="off"/>
                                </div>
                                <div class="col">
                                    <label for="">Agreement Expiry Date</label>
                                    <flat-pickr
                                        v-model="editItem.agreement_expiry"
                                        :config="flatpickr_config"
                                        class="form-control"
                                        placeholder="Select expiry date"
                                    />
                                </div>
                            </div>
                        </div>

                        <div class="form-row mt-1">
                            <div class="col-12 text-right">
                                <button type="button" class="btn btn-success" @click.prevent="update_agent_data()">Update</button>
                            </div>
                        </div>
                    </div>
                </sidebar-form>
            </div>
        </div>


    </main-layout>
</section>
</template>

<script>

import vue2Dropzone from 'vue2-dropzone'
import 'vue2-dropzone/dist/vue2Dropzone.min.css'
import MainLayout from './MainLayout.vue';
import feather from 'feather-icons';
import flatPickr from 'vue-flatpickr-component';
import swal from 'bootstrap-sweetalert';
import SidebarForm from '../SidebarForm';
import Treeselect from '@riophae/vue-treeselect';

export default{
    name: 'AddNewMultipleAgent',
    components:{
        MainLayout,
        vueDropzone: vue2Dropzone,
        SidebarForm,
        Treeselect,
        flatPickr
    },
    data:()=>{
        return {
            saveData: true,
            excelFileImported: false,
            success: false,
            importedList: [],
            dropzone_configs: {},
            editItem: {},
            show_modal_form: false,
            info:{
                edit_index: null
            },
            list:{
                territories:[]
            },        
            flatpickr_config: {
                dateFormat: 'd/m/Y'
            }
        };
    },
    computed: {
        store_countries: function(){            
            return this.$store.state.site.countries;
        },
        treeselect_countries: function(){
            return this.store_countries.map(each=>{
                return {
                    id: each.id,
                    label: each.name
                }
            });
        }
    },
    created () {
        this.setup_urls();
        this.getRegionList();
        this.dropzoneOptions();
        this.get_territories();
    },
    methods:{
        dropzoneOptions: function () {
            var ref = this;
            ref.dropzone_configs = {
                url: ref.url('api/v1/uclan/ajax/mulitiple_agent_file_upload'),
                // url: ref.url('api/v1/university/ajax/agent_file_upload_data'),
                thumbnailWidth: 200,
                addRemoveLinks: true,
                multipleUpload: false,
                maxFiles: 1,
                acceptedFiles: '.xls,.xlsx',
                headers: {
                    'Authorization': 'Bearer '+ localStorage.getItem('uni_api_token'),
                    'Access-Control-Allow-Origin': '*'
                }
            }
        },
        deleteItem: function (index) {
            swal({
                title: "Are you sure?",
                text: "Press Yes to confirm or Cancel",
                type: "warning",
                showCancelButton: true,
                cancelButtonClass: "btn-light",
                confirmButtonClass: "btn-danger",
                confirmButtonText: "Yes",
                cancelButtonText: "Cancel",
            }, (isConfirm)=>{

                if(!isConfirm) return;
                this.importedList.splice(index, 1);
                

            });
        },
        vsuccess: function (file, response) {
            // swal(response.msg, "", "success")
            this.importedList = response.data.imported_list;
            this.excelFileImported = true;
            this.$refs.agent_list_upload_dropzone.removeAllFiles();
        },
        verror: function (file, response) {

            swal('Excel file import failed!', response.errors.headers[0], "error")
        },
        clearDropzone: function () {
            this.$refs.agent_list_upload_dropzone.removeAllFiles();
        },
        regionCountry (region) {
            const countryList = region.region_countries.map(item => {
                return {
                    id: item.country.id,
                    name: item.country.name
                }
            })
            return countryList
        },
        getRegionList: async function () {

            var ref=this;
            var jq=ref.jq();
            try{
                ref.wait_me('.region-list');
                var res = await jq.get(ref.url('api/v1/university/ajax/get_region_list'));
                // ref.alert(res.msg);
                this.regionList = res.data.regionList

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.region-list', 'hide');
            }
        },
        processToUploadData: async function (data) {

            var ref=this;
            var jq=ref.jq();
            try{
                var formData = {
                    agents: data
                }
                ref.wait_me('.wait_me_to_process');
                var res = await jq.post(ref.url('api/v1/uni/ajax/add_agency'), formData);
                ref.alert(res.msg);
                this.$router.push('/agency-list');
                this.excelFileImported = false

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_to_process', 'hide');
            }
        },
        toggle_modal_form: function(){
            this.show_modal_form = !this.show_modal_form;
        },
        editAgent: function (item, index) {

            console.log(item);
            this.editItem = JSON.parse(JSON.stringify(item));
            // this.editItem.dob = moment(this.editItem.dob).format("DD MMM YYYY");
            this.show_modal_form = !this.show_modal_form;
            this.info.edit_index=index;
            
        },
        get_territories: async function(){

            var ref=this;
            var jq=ref.jq();

            try{

                var res = await jq.get(ref.url('api/v1/uni/ajax/get_territories'));
                this.list.territories = res.data.territories

            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }

        },
        update_agent_data: async function(){

            if(this.info.edit_index===null){
                this.alert('Unable to update agent data', 'error');
                return;
            }

            var ref=this;
            var jq=ref.jq();

            try{

                var f = this.editItem;

                ref.wait_me('.wait_me_edit_form');
                var res = await jq.post(ref.url('api/v1/uni/ajax/update_agent_before_add_agency'), f);
                ref.alert(res.msg);

                ref.importedList[ref.info.edit_index]=res.data;
                ref.info.edit_index=null;
                ref.editItem={};
                ref.show_modal_form=false;
                
            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }finally{
                ref.wait_me('.wait_me_edit_form', 'hide');
            }

        }
    },
    mounted: async function(){
        feather.replace();
    }
}
</script>

<style>
    @import '../../static/vuexy/app-assets/vendors/css/file-uploaders/dropzone.min.css';
    @import '../../static/vuexy/app-assets/css/plugins/forms/form-file-uploader.css';

</style>