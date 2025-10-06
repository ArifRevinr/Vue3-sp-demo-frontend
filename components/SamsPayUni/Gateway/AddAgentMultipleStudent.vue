<template>
<section class="region-list">
    <main-layout>        
        <div class="content-header row">
            <div class="content-header-left col-md-9 col-12 mb-2">
                <div class="row breadcrumbs-top">
                    <div class="col-12">
                        <!-- <h2 class="content-header-title float-left mb-0">Gateway</h2> -->
                        <h5 class="content-header-title float-left mt-50">Gateway</h5>
                        <div class="breadcrumb-wrapper">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><router-link to="/">Dashboard</router-link></li>
                                <li class="breadcrumb-item active"><router-link to="/gateway/all-application">All Lists</router-link></li>
                                <li class="breadcrumb-item active"><router-link :to="`/gateway/intake-wise-agent-list/${$route.params.intake_id}`">{{ intakeInfo.name }}</router-link></li>
                                <li class="breadcrumb-item active">Import Agent Student</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </div>
                
        <div class="row" v-if="this.editItem">
            <div class="col-md-6"></div>
            <div class="col-md-6">
                <sidebar-form 
                    :show_sidebar="show_modal_form"
                    v-on:toggle-sidebar="toggle_modal_form()"
                    title="Edit Student"
                    >
                    <div class="mb-1">
                        <h5 class="">
                            <span class="align-middle">Edit Student</span>
                        </h5>
                    </div>
                    <div class="flex-grow-1 wait_me_edit_form">
                        <div class="row">
                            <div class="col-12">
                                <div class="form-group">
                                    <label for="agent_code"><b>Agent Code</b> <span class="text-danger">*</span></label>
                                    <input type="text" v-model="editItem.agent_code" class="form-control" id="agent_code" placeholder="Enter agent code">
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="form-group">
                                    <label for="student_id"><b>Student ID</b> </label>
                                    <input type="text" v-model="editItem.student_id" class="form-control" id="student_id" placeholder="Enter student ID">
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="form-group">
                                    <label for="student_id"><b>UCAS ID</b></label>
                                    <input type="text" v-model="editItem.ucas_id" class="form-control" id="ucas_id" placeholder="Enter UCAS ID">
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="form-group">
                                    <label for="edit_intake_name"><b>First/Given Name</b> <span class="text-danger">*</span></label>
                                    <input type="text" v-model="editItem.first_name" class="form-control" id="edit_intake_name" placeholder="Enter intake name">
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="form-group">
                                    <label for="edit_intake_name"><b>Last/Family Name</b> <span class="text-danger">*</span></label>
                                    <input type="text" v-model="editItem.last_name" class="form-control" id="edit_intake_name" placeholder="Enter intake name">
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="form-group">
                                    <label for="country_id"><b>Country</b> <span class="text-danger">*</span></label>
                                    <treeselect v-model="editItem.country_id" :options="countryList" placeholder="Select Country" id="country_id" autocomplete="off"/>
                                </div>
                            </div>

                            <div class="col-12">
                                <button type="button" class="btn btn-success mr-1" @click.prevent="updateFormData()">Update</button>
                            </div>
                        </div>
                    </div>
                </sidebar-form>
            </div>
        </div>


            <div class="content-body">
                 <!-- Dropzone section start -->
                <section id="dropzone-examples"> 

                    <div class="row">
                        <div class="col-12">
                            <div class="card" v-show="!excelFileImported">
                                <div class="card-header">
                                    <h4 class="card-title">Add Lists From Agents Through EXCEL File Upload</h4>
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
                                                        <p class="card-text">1.<a :href="url('static/uni_agent_student_upload_file_sample_v7.xlsx')"> Click here to download the sample excel file</a>.</p>
                                                        <p class="card-text">2. Please don't remove the header section in the excel.</p>
                                                        <p class="card-text">3. The example data is dummy for your understanding. This is just to guide you how to fill up the form. Please remove that example data.</p>
                                                        <!-- <p class="card-text">4. Please keep the date format as it is in the sample data.</p> -->
                                                        <p class="card-text">4. Fill up the file</p>
                                                        <p class="card-text">5. Reupload the completed file</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-6 dropzone-section">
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
                                                v-on:vdropzone-sending="sendingEvent"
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
                                <div class="card-body">
                                    <!-- <div v-for="(item, index) in importedList" :key="index">
                                        <p><span class="badge badge-dark" v-if="item.duplicate_item == 1">{{ item.email }}</span></p>
                                    </div> -->
                                    <button @click="remove_and_re_upload()" class="btn btn-danger mb-2">Remove All Data</button>

                                    <button @click="processToUploadData(importedList)" class="btn btn-success mb-2 pull-right">Process To Upload Data</button>                                    
                                    
                                    <div class="table-responsive">
                                        <table class="table table-hover" id="uni_agent_multiple_student_upload">
                                            <thead>
                                                <tr>
                                                    <th>#</th>
                                                    <th>Agent Code</th>
                                                    <th>Student ID</th>
                                                    <th>UCAS ID</th>
                                                    <th>First Name</th>
                                                    <th>Last Name</th>
                                                    <th>Nationality</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr v-for="(item, index) in importedList" :key="index">
                                                    <td v-html="index + 1"></td>
                                                    <td>
                                                        <div @click="editData(item)">
                                                            <span v-html="item.agent_code" class="mr-1"></span>
                                                            <i v-if="!item.match_agent_code || item.match_agent_code=='0'" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Agent code not match'"></i><br/>
                                                            <small v-show="item.agent_company_name" v-html="item.agent_company_name" class="mr-1"></small>
                                                        </div>
                                                    </td>
                                                     <template v-if="!item.student_id && !item.ucas_id">
                                                        
                                                         <td > <i  @click="editData(item)" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Student ID and UCAS ID both can not be empty for a student'"></i></td>
                                                         <td > <i  @click="editData(item)" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Student ID and UCAS ID both can not be empty for a student'"></i></td>
                                                     </template>
                                                     <template v-else>
                                                       <td>
                                                            <span v-if="item.student_id" @click="editData(item)" v-html="item.student_id" class="mr-1"></span>
                                                            <span v-else>-</span>
                                                            <i v-if="item.duplicate_student_id == 1" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Duplicate entry'"></i>

                                                            <i v-if="item.invalid_student_id" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Invalid Student ID'"></i>
                                                        </td>
                                                        <td >
                                                            <span v-if="item.ucas_id">{{item.ucas_id}}</span> <span v-else>-</span>
                                                        </td>
                                                     </template>

                                                    <td v-html="item.first_name"></td>
                                                    <td v-html="item.last_name"></td>

                                                    <td v-html="item.nationality"></td>
                                                    <td>
                                                        <button @click="editData(item)" class="btn btn-outline-info btn-sm mr-1">
                                                            <i v-tooltip="'Edit'" class="fa fa-pencil" aria-hidden="true"></i>
                                                        </button>
                                                        <button @click="deleteItem(index)" class="btn btn-outline-danger btn-sm">
                                                            <i v-tooltip="'Delete'" class="fa fa-trash" aria-hidden="true"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> 

                </section> 
            </div>    
    </main-layout>
</section>
</template>

<script>

import vue2Dropzone from 'vue2-dropzone'
import 'vue2-dropzone/dist/vue2Dropzone.min.css'
import MainLayout from '../MainLayout.vue';
import feather from 'feather-icons';
import swal from 'bootstrap-sweetalert';
import SidebarForm from '../../SidebarForm';
// import flatPickr from 'vue-flatpickr-component';
import Treeselect from '@riophae/vue-treeselect';
import Swal from 'sweetalert2';
// import moment from 'moment';

export default{
    name: 'AddAgentMultipleStudent',
    components:{
        MainLayout,
        vueDropzone: vue2Dropzone,
        SidebarForm,
        // flatPickr,
        Treeselect
    },
    data:()=>{
        return {
            saveData: true,
            excelFileImported: false,
            success: false,
            importedList: [],
            dropzone_configs: {},
            intake_id: '',
            show_modal_form: false,
            editItem: {},
            configs: {
                flatpickr: {
                    dateFormat: 'd M Y',
                    maxDate: new Date()
                },        
                flatpickr2: {
                    dateFormat: 'd M Y',
                    mode: "range"
                }        
            },
            courseLevelList: [],
            intakeList:[],
            intakeDataList:[],
            list:{
                months:[],
                years:[]
            },
            intakeInfo:{
                name: 'Loading...'
            },
            countryList: []
        };
    },
    created () {
        this.setup_urls();
        this.dropzoneOptions()
        this.init_data();
    },
    methods:{
        sendingEvent (file, xhr, formData) {
            formData.append('intake_id', this.hash_id(this.$route.params.intake_id, false)[0]);
        },
        init_data: async function(){

            var ref=this;
            var jq=ref.jq();
            var url=ref.url('api/v1/uclan/ajax/mulitiple_uni_agent_student_import_init_data');

            try{

                var res=await jq.get(url);
                ref.list.months=res.data.months;
                ref.list.years=res.data.years;

            } catch (err){

                ref.alert(ref.err_msg(err), 'error');

            }

        },
        dropzoneOptions: function () {
            var ref = this;
            ref.dropzone_configs = {
                url: ref.url('api/v1/uni/ajax/multiple_uni_agent_student_excel_file_import'),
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
        vsuccess: function (file, response) {
            // swal(response.msg, "", "success")
            this.importedList = response.data.imported_list.map((item, index) => {
                const mapData = {
                    index: index
                }
                return Object.assign({}, item, mapData)
            });
            this.$refs.agent_list_upload_dropzone.removeAllFiles();
            this.excelFileImported = true;
            this.check_duplicate_exists();
        },
        verror: function (file, response) {
            swal(response.msg, "", "danger")
        },
        clearDropzone: function () {
            this.$refs.agent_list_upload_dropzone.removeAllFiles();
        },
        getUniIntakeInfoData: async function(){

            var ref=this;
            var jq=ref.jq();

            var intake_id = null;

            if (!ref.$route.params.intake_id) {
               this.$router.push({ name: 'AllApplication' })
            } else {
                intake_id = this.hash_id(this.$route.params.intake_id, false)[0]
                if (!intake_id) {
                    this.$router.push({ name: 'AllApplication' })
                }else{

                    try{

                        var server_res = await jq.get(ref.url('api/v1/university/ajax/get_uni_intake_info'), {
                            intake_id: intake_id
                        });
                        ref.intakeInfo = server_res.data.intake;
                    }catch(err){
                        ref.alert(ref.err_msg(err), 'error');
                    }

                }
            }
        },
        getCourseLevelList: async function(){

            var ref=this;
            var jq=ref.jq();
            try {
                var res = await jq.get(ref.url('api/v1/university/ajax/get_university_course_level_list'));
                if (res.data.list && res.data.list.length) {
                    this.courseLevelList = res.data.list.map(item => {
                        return {
                            id: item.course_level.id,
                            label: item.course_level.name
                        }
                    });
                    this.courseTitleList = res.data.list.map(item => {
                        return {
                            id: item.course_level.id,
                            label: item.course_level.name
                        }
                    });
                }
                // console.log('this.courseLevelList', res.data.list)

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        getIntakeList: async function () {
            var ref=this;
            var jq=ref.jq();
            try {
                var res = await jq.get(ref.url('api/v1/university/ajax/get_intake_list'));
                this.intakeList = res.data.list.map(item => {
                    return {
                        id: item.id,
                        label: item.name
                    }
                })
                this.intakeDataList = res.data.list
                // console.log('this.intakeDataList', this.intakeDataList)
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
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
        toggle_modal_form: function(){
            this.show_modal_form = !this.show_modal_form;
        },
        editData: function (item) {
            // console.log(item);
            this.editItem = JSON.parse(JSON.stringify(item))
            // this.editItem.dob = moment(this.editItem.dob).format("DD MMM YYYY");
            this.show_modal_form = !this.show_modal_form;
        },
        updateFormData: async function () {
            var ref=this;
            var jq=ref.jq();
            
            try{
                ref.wait_me('.wait_me_to_process');
                var res = await jq.get(ref.url('api/v1/uclan/ajax/agent_student_duplicate_check'), this.editItem);

                const importedListCopy = this.importedList.map(item => item.index === this.editItem.index ? {...this.importedList, ...this.editItem} : item );
                this.importedList = importedListCopy
                
                /* const intakeObj = this.intakeDataList.find(data => data.id == this.editItem.intake_id) */

                const objIndex = this.importedList.findIndex((item => item.index === this.editItem.index))

                //this.importedList[objIndex].intake_month = intakeObj.intake_month

                //this.importedList[objIndex].intake_month = intakeObj.intake_month;

                this.importedList[objIndex].duplicate_student_id = res.data.duplicate_student_id
                this.importedList[objIndex].match_agent_code = res.data.match_agent_code
                this.importedList[objIndex].agent_company_name = res.data.agent_company_name
                this.importedList[objIndex].nationality = res.data.nationality
                this.importedList[objIndex].course_level = res.data.course_level
                this.importedList[objIndex].domicile = res.data.domicile

                this.show_modal_form = !this.show_modal_form;
                Swal.fire({
                    position: 'top-center',
                    icon: 'success',
                    title: 'Data updated successfully!',
                    showConfirmButton: false,
                    timer: 1500
                });

                ref.check_duplicate_exists();

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_to_process', 'hide');
            }
        },
        processToUploadData: async function (data) {

            var ref=this;
            var jq=ref.jq();

            // const countryCheck = data.filter(item => item.country_id == null)
            /* if (countryCheck.length) {
                ref.alert('Student nationality cannot be empty', 'error')
                return;
            } */
            
            const duplicate_student_id = data.find(item => item.duplicate_student_id == 1)
            const match_agent_code = data.find(item => item.match_agent_code == 0)
            let has_invalid_student_id=data.find(item => item.invalid_student_id);
            let has_empty_student_ucas_id=data.find(item => !item.student_id && !item.ucas_id);

           
            if(has_invalid_student_id){
                ref.alert('Please remove or edit all invalid student id before process', 'error');
                return;
            }
            if(has_empty_student_ucas_id){
                ref.alert('Student ID and UCAS ID both can not be empty for a student', 'error');
                return;
            }

            if (duplicate_student_id != undefined) {
                ref.alert('Please remove or edit duplicate entry before process', 'error')
            } else if (match_agent_code != undefined) {
                ref.alert('Agent code not match. Please remove or edit before process', 'error')
            } else {
                try{
                    var formData = {
                        agent_students: data,
                        intake_id: this.intakeInfo.id,
                    }
                    ref.wait_me('.wait_me_to_process');
                    var res = await jq.post(ref.url('api/v1/uni/ajax/mulitiple_uni_agent_student_store_v2'), formData);
                    ref.alert(res.msg);
                    this.$router.push('/gateway/intake-wise-agent-list/' + this.$route.params.intake_id)
                    this.excelFileImported = false

                } catch (err) {
                    ref.alert(ref.err_msg(err), 'error');
                }
                finally {
                    ref.wait_me('.wait_me_to_process', 'hide');
                }
            }
        },
        remove_and_re_upload: function(){

            swal({
                title: "Are you sure you want to remove the data?",
                text: "Press Yes to Confirm or Cancel",
                type: "warning",
                showCancelButton: true,
                cancelButtonClass: "btn-light",
                confirmButtonClass: "btn-danger",
                confirmButtonText: "Yes",
                cancelButtonText: "Cancel",
            }, (isConfirm)=>{

                if(isConfirm) this.excelFileImported = false;              

            });
             
        },
        // check_duplicate_exists: async function(){

        //     var ref=this;
        //     var jq=ref.jq();
        //     var url=ref.url('api/v1/uclan/ajax/uni_as_upload_unique_check');

        //     let form_data={
        //         list: ref.importedList,
        //         intake_id: ref.hash_id(ref.$route.params.intake_id, false)[0]
        //     }

        //     try{

        //         let res=await jq.post(url, form_data);
        //         ref.importedList=res.data.importedList;
                
        //     }catch(error){
        //         console.log(error);
        //     }

        // },
        check_duplicate_exists: async function(){

            var ref=this;
            var jq=ref.jq();
            var url=ref.url('api/v1/uni/ajax/uni_as_upload_unique_check');

            let form_data={
                list: ref.importedList.map(item => {
                        return {
                            match_agent_code: item.match_agent_code,
                            student_id: item.student_id,
                            ucas_id: item.ucas_id,
                            duplicate_student_id: item.duplicate_student_id,
                        }
                    }),
                intake_id: ref.hash_id(ref.$route.params.intake_id, false)[0]
            }

            try{

                let res=await jq.post(url, form_data);
                ref.importedList = ref.importedList.map(item => {

                    const studentObj = res.data.importedList.find(student => student.student_id == item.student_id)

                    if (studentObj) {
                        item.duplicate_student_id = studentObj.duplicate_student_id;
                        item.invalid_student_id=studentObj.invalid_student_id;
                    }

                    return Object.assign(item);

                });

                console.log(ref.importedList);
                
            }catch(error){
                console.log(error);
            }

        }
    },
    mounted: async function(){
        feather.replace();
        this.getUniIntakeInfoData()
        this.getCourseLevelList()
        this.getIntakeList()
        const countries = await this.countries()
        this.countryList = countries.map(item => {
            return {
                id: item.id,
                label: item.name
            }
        });
    }
}
</script>

<style>
    @import '../../../static/vuexy/app-assets/vendors/css/file-uploaders/dropzone.min.css';
    @import '../../../static/vuexy/app-assets/css/plugins/forms/form-file-uploader.css';

    #uni_agent_multiple_student_upload tr td{
        margin: 0;
        padding: 5px 0px;
        text-align: center;
    }
    #uni_agent_multiple_student_upload tr th{
        margin: 0;
        text-align: center;
        padding: 10px 5px;
    }
</style>