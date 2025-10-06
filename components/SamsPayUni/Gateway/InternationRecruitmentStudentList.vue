<template>
    <section class="agent-wise-student-list">

        <div v-if="auth_user">
            <div v-if="permission_check('international_office')">
                <div class="card bg-light-gray mb-1" v-show="flag.show_filter">
                    <div class="card-body">
                        <div class="row">
                            <div class="col">
                                <h5>Search Filter</h5>
                            </div>
                        </div>
                        <div class="form-row mt-1">
                            <div class="col-md-2">
                                <input type="text" v-model="search.uni_ref_no" class="form-control" id="uni_ref_no" placeholder="Student ID">
                            </div>
                            <div class="col-md-2">
                                <input type="text" v-model="search.first_name" class="form-control" id="first_name" placeholder="First Name">
                            </div>
                            <div class="col-md-2">
                                <input type="text" v-model="search.last_name" class="form-control" id="last_name" placeholder="Last Name">
                            </div>
                            <div class="col-md-2">
                                <treeselect v-model="search.course_level_id" :options="courseLevelList" id="course_level_id" placeholder="Select Course Level" autocomplete="off"/>
                            </div>
                            <div class="col-md-4">
                                <treeselect v-model="search.country_id" :options="countryList" id="country_id" placeholder="Select Country" autocomplete="off"/>
                            </div>
                            <!-- <div class="col-md-2">
                                <treeselect v-model="search.funding_source" :options="fundingSourceList" id="funding_source" placeholder="Funding Source" autocomplete="off"/>
                            </div> -->
                        </div>
                        <div class="form-row mt-1">
                            <div class="col-md-2">
                                <treeselect v-model="search.verification_status" :options="verificationStatusList" id="verify" placeholder="Verification Status" autocomplete="off"/>
                            </div>
                            <div class="col-md-2">
                                <input type="text" v-model="search.ucas_id" class="form-control" id="ucas_id" placeholder="UCAS ID">
                            </div>
                            <div class="col-md-2">
                                <treeselect v-model="search.agent_tagged_status" :options="agent_tagged_statuses_treeselect" id="agent_tagged_status" placeholder="Agent Status" autocomplete="off"/>
                            </div>
                            <div class="col-md-2">
                                <treeselect v-model="search.student_enrollment_status" :options="student_enrollment_statuses_treeselect" id="student_enrollment_status" placeholder="Student Status" autocomplete="off"/>
                            </div>
                            <div class="col-md-2">
                                <treeselect v-model="search.io_status" :options="io_statuses_treeselect" id="io_status" placeholder="IR Status" autocomplete="off"/>
                            </div>
                            <!-- <div class="col-md-2">
                                <treeselect v-model="search.course_type_id" :options="uniCourseTypeStatuses" id="course_type_id" placeholder="Select Course Type" autocomplete="off"/>
                            </div> -->
                            <div class="col-md-2">
                                <div class="form-row">
                                    <div class="col-md-6">
                                        <button class="btn btn-primary btn-block" @click="searchData()">Search</button>
                                    </div>
                                    <div class="col-md-6">
                                        <button class="btn btn-outline-danger btn-block" @click="ClearSearchData()">Clear</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="col-md-12 d-flex content-header pt-2 pb-1">
                        <div class="col-md-6 d-flex">
                            <div class="col-md-7" v-if="agentListInfo.agent_company">
                                <div class="d-flex p-50 border-radius-10 box-shadow-inset" :class="checkCurrentDateLessThenDate(agentListInfo.agent_company.agreement_expiry) ? '' : 'bg-extra-light-danger'">
                                    <div class="avatar-wrapper" v-if="agentListInfo.agent_company.country">
                                        <div class="avatar  mr-1" v-tooltip="agentListInfo.agent_company.country.name">
                                            <img :src="agentListInfo.agent_company.country.flag_url" alt="Avatar" height="32" width="32">
                                        </div>
                                    </div>
                                    <router-link to="/settings/agent-account-managers" class="d-flex" v-else>
                                        <div class="avatar-wrapper align-center">
                                            <div class="avatar bg-light-warning mr-1">
                                                <small class="avatar-content">
                                                    <user-plus-icon size="1.5x" class="custom-class"></user-plus-icon>
                                                </small>
                                            </div>
                                        </div>
                                    </router-link>
                                    <div>
                                        <h5 v-html="agentListInfo.agent_company.name" class="d-flex"></h5>
                                        <p>
                                            <span @click="gotoAgentProfilePage(agentListInfo)" v-tooltip="'Agent Code'" class="badge badge-pill badge-light-primary cursor-pointer" v-html="agentListInfo.agent_company.agent_code"></span>
                                            <span v-tooltip="'Primary Market For Commission'" class="badge badge-pill badge-light-info ml-50" v-if="agentListInfo.agent_company.territory" v-html="agentListInfo.agent_company.territory.name"></span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                          
                            <div class="col-md-5 p-0">
                                <div class="p-50 border-radius-10 box-shadow-inset">
                                    List Ref: <span v-html="agentListInfo.list_code" class="text-uclan"></span><br/>
                                    Submitted: <small v-html="dDate(agentListInfo.submitted_at)"></small><br/>
                                    <span v-if="cn(agentListInfo, 'agent_company.assigned_account_manager')" v-tooltip="'Account Manager'">
                                        AM: <span class="font-weight-bold" v-html="cn(agentListInfo, 'agent_company.assigned_account_manager.name')"></span>
                                    </span>
                                    <span v-else  v-tooltip="'Account Manager'">
                                        AM: <strong class="text-warning"><i class="fa fa-exclamation-triangle mr-50" aria-hidden="true"></i>Account Manager Missing</strong>
                                    </span>
                                </div>
                            </div>
                        
                        </div>
                        <div class="col-md-6 text-right">
                            <div class="row">
                                <div class="col-md-7 m-0 box-shadow-inset border-radius-10 list-status">
                                    <span class="mr-1 font-weight-bolder">Claim Status</span>

                                    <span v-tooltip="'Agent Student Claim Status'"
                                        v-if="agentListInfo.list_status_info && (
                                            agentListInfo.list_status_info.code == 'as_list_status_new' ||
                                            agentListInfo.list_status_info.code == 'as_list_status_completed' ||
                                            agentListInfo.list_status_info.code == 'as_list_status_notified_agent' ||
                                            agentListInfo.list_status_info.code == 'as_list_status_po_issued'
                                        )"
                                        class="badge badge-pill font-size-15 p-75 mr-1" :class="agentListInfo.list_status_info.parsed_data ? 'badge-light-'+agentListInfo.list_status_info.parsed_data.color : ''">
                                        {{ getListStatusName(agentListInfo) }}
                                    </span>
                                    <b-dropdown size="md"
                                        v-else
                                        :disabled="!accessForAccountManagerOrSystemOrSuperAdmin() || listStatusCheckWithoutInProcess(agentListInfo)"
                                        style="min-width: 120px !important"
                                        :variant="as_list_status_color()"
                                        :class="agentListInfo.list_status_remark && agentListInfo.list_status_remark.remarks ? '' : 'mr-1'">
                                        <template #button-content>
                                            <small style="font-weight: 700" v-html="as_list_status_name()"></small>
                                        </template>
                                        <b-dropdown-item href="javascript:void(0)" v-for="dropdown in filter_selected_list_status(asListStatusesNewInProcessAndValidationPending)" @click="asListStatusUpdate(dropdown)" :key="dropdown.id">
                                                <small :class="'text-' + dropdown.color" v-html="dropdown.name"></small>
                                        </b-dropdown-item>
                                    </b-dropdown>

                                  

                                    <i :class="'fa fa-info-circle ml-25 mr-1 text-' + as_list_status_color()" v-if="agentListInfo.list_status_remark && agentListInfo.list_status_remark.remarks" v-tooltip="'Remarks: ' + agentListInfo.list_status_remark.remarks"> </i>
                                </div>
                                <div class="col-md-5 p-0 ml-0">
                                    <i v-if="info.review_reason" class="fa fa-info-circle text-warning fa-lg mr-1" aria-hidden="true" v-tooltip="'Review Reason: '+info.review_reason"></i>

                                    <a download :href="info.download_url" class="btn btn-primary waves-effect mr-1"><i data-feather='download'></i> Download</a>
                                    <button type="button" @click="toggle_filter()" class="btn btn-secondary waves-effect waves-float waves-light"><i data-feather='filter'></i></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card">

                    <div class='row mt-25 mb-3' v-if="comm_structure.length">
                        <div class='col'>
                            <div class="">
                                <table class="table table-sm">
                                    <thead>
                                        <tr>
                                            <th>Commission Structure: </th>

                                            <template v-for="(row, index) in comm_structure" :key="index">
                                                <th class="text-center align-middle" :class="info.regular_comm_percentage==row.percentage?'bg-info':''">
                                                    <div class="d-inline" v-if="row.stu_range_to">
                                                    <span v-html="row.stu_range_from"></span> - <span v-html="row.stu_range_to"></span>
                                                    </div>
                                                    <div class="d-inline" v-else>
                                                    <span v-html="row.stu_range_from"></span>+
                                                    </div>
                                                    Enrollments: <strong v-html="row.percentage+'%'"></strong>
                                                </th>
                                            </template>

                                        </tr>
                                    </thead>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="col-md-8 pl-2 pb-50 mb-0 d-flex align-items-end">
                            <small @click="getStatusWiseListData('')" class="cursor-pointer badge badge-pill badge-light-primary mr-1" v-html="'Total - ' + agentListStudentCount.total_students"></small>
                            <small @click="getStatusWiseListData('tagged')" v-tooltip="'Agent Properly Tagged'" class="cursor-pointer badge badge-pill badge-light-success mr-1" v-html="'Tagged - ' + agentListStudentCount.total_student_tagged"></small>

                            <small @click="getStatusWiseListData('not_tagged')" v-tooltip="'Agent Not Tagged'" class="cursor-pointer badge badge-pill badge-light-danger mr-1" v-html="'Not Tagged - ' + agentListStudentCount.total_student_not_tagged"></small>

                            <small @click="getStatusWiseListData('verified')" v-tooltip="'Auto Verified'" class="cursor-pointer badge badge-pill badge-light-success mr-1" v-html="'Verified - ' + agentListStudentCount.total_student_verified"></small>

                            <small @click="getStatusWiseListData('unverified')" v-tooltip="'Auto Unverified'" class="cursor-pointer badge badge-pill badge-light-danger mr-1" v-html="'Unverified - ' + agentListStudentCount.total_student_unverified"></small>
                            <small @click="getStatusWiseListData('tagged_enrolled')" v-tooltip="'Tagged & Enrolled'" class="cursor-pointer badge badge-pill badge-light-success mr-1" v-html="'Tagged & Enrolled - ' + agentListStudentCount.total_tagged_and_enrolled"></small>
                            <small @click="getStatusWiseListData('io_status_declined')" v-tooltip="'Declined'" class="cursor-pointer badge badge-pill badge-light-danger mr-1" v-html="'Declined - ' + agentListStudentCount.total_student_declined"></small>

                            <b v-if="agentStudentListData && agentStudentListData.length && totalCommissionAmount == 0" v-html="'Total Commission: 0'"></b>
                            <b v-if="agentStudentListData && agentStudentListData.length && totalCommissionAmount > 0" v-html="'Total Commission: £ ' + float2(totalCommissionAmount)"></b>
                        </div>
                        <div class="col-md-4 text-right">
                            <b-dropdown v-if="agentStudentListData && agentStudentListData.find(data => data.batch_checked == true)" size="sm" id="dropdown_button" variant="outline-primary" class="mb-1">
                                <template #button-content>
                                    <small style="font-size: 14px; font-weight: 700" v-html="'Change I.R Status'"></small>
                                </template>
                                <b-dropdown-item href="javascript:void(0)" v-for="dropdown in studentIoStatuses" v-on:click="selectedStudentsIoStatusUpdate(dropdown, agentListInfo.id)" :key="dropdown.id">
                                    <small :class="'text-' + dropdown.color" v-html="dropdown.name"></small>
                                </b-dropdown-item>
                            </b-dropdown>

                            <b-dropdown id="dropdown-dropleft" dropleft size="sm" variant="link" class="text-dark" toggle-class="text-decoration-none" no-caret>
                                <template #button-content>
                                    <!-- <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span> -->
                                    <span class="btn btn-primary btn-sm waves-effect font-size-14"><i class="fa fa-plus-circle" aria-hidden="true"></i> Activities</span>
                                    <!-- <a download :href="info.download_url" class="btn btn-primary waves-effect mr-1"><i data-feather='download'></i> Download</a> -->
                                </template>
                                <b-dropdown-item href="javascript:void(0)" v-if="permission_check('communications')" @click="open_list_requests(agentListInfo)">
                                    <div class="position-relative d-inline-block mr-1">
                                        <i class="fa fa-comment-o" v-tooltip="'Communicate with the agent about the list'"></i>
                                        <span class="badge badge-pill badge-light-success badge-up text-success" v-html="agentListInfo.total_communication_count"></span>
                                    </div> Communication
                                </b-dropdown-item>
                                <b-dropdown-item href="javascript:void(0)" v-if="permission_check('task_add')" @click="open_assign_task_modal(agentListInfo)">
                                    <div class="position-relative d-inline-block mr-1">
                                        <i class="fa fa-check-square-o custom-class" v-tooltip="'Assign a task'"></i>
                                        <span class="badge badge-pill badge-light-success badge-up text-success" v-html="agentListInfo.total_task_count"></span>
                                    </div> Assign a task
                                </b-dropdown-item>
                                <b-dropdown-item href="javascript:void(0)" @click="open_agent_student_list_activity_log(agentListInfo)">
                                    <i class="fa fa-clock-o cursor-pointer mr-1" v-tooltip="'Activity Log for the List'"></i> Activity Log
                                </b-dropdown-item>
                            </b-dropdown>

                              
                        </div>
                    </div>

                    <div class="card-datatable table-responsive p-0 wait_student_list"  style="min-height:400px">
                        <table class="table">
                            <thead class="thead-light">
                                <tr>
                                    <th class="text-center px-1" v-if="disabled != true">
                                        <b-form-checkbox
                                            v-if="agentStudentListData && agentStudentListData.length && agentStudentListData.find(item => item.agent_tagged_status != null && item.student_enrollment_status != null)"
                                            id="io_status_all"
                                            class="ml-25"
                                            v-model="batch_all"
                                            @change="studentItemPushForIOStatusAll()"
                                            >
                                            <span class="font-size-13">All</span>
                                        </b-form-checkbox>
                                    </th>
                                    <th class="px-50 text-center">#</th>
                                    <th class="px-1"></th>
                                    <th class="px-1" width="25%">
                                        Student Details
                                        <i v-if="studentNameAsc == 'student_unsort'" @click="getStatusWiseListData('student_unsort')" class="fa fa-sort cursor-pointer"></i>
                                        <i v-if="studentNameAsc == 'student_name'" @click="getStatusWiseListData('student_name')" class="fa fa-sort-asc cursor-pointer"></i>
                                        <i v-if="studentNameAsc == 'student_name_desc'" @click="getStatusWiseListData('student_name_desc')" class="fa fa-sort-desc cursor-pointer"></i>
                                    </th>
                                    <th class="px-1" width="40%">
                                        COURSE Details
                                        <!-- <i v-if="courseNameAsc == 'course_unsort'" @click="getStatusWiseListData('course_unsort')" class="fa fa-sort cursor-pointer"></i>
                                        <i v-if="courseNameAsc == 'course_name'" @click="getStatusWiseListData('course_name')" class="fa fa-sort-asc cursor-pointer"></i>
                                        <i v-if="courseNameAsc == 'course_name_desc'" @click="getStatusWiseListData('course_name_desc')" class="fa fa-sort-desc cursor-pointer"></i> -->
                                    </th>
                                    <!-- <th width="5%" class="text-right px-1" v-tooltip="'Fees/Commissionable Amount'">Fees/Comm AMT</th>   -->
                                    <th width="5%" class="text-right px-1">Fees</th>
                                    <th width="5%" class="text-right px-1">Commission</th>
                                    <th width="5%" class="text-right px-1">Remarks</th>
                                    <th class="px-1" width="7%">Agent</th>
                                    <th class="px-1" width="7%">Student</th>
                                    <!-- <th>V.Status</th>  -->
                                    <th class="px-1" width="7%">IR.Status</th>
                                    <th class="px-1" width="7%" v-if="checkHaveFinanceOfficeStudent(agentStudentListData)">FO.Status</th>
                                    <!-- <th>
                                        <div class="custom-control custom-checkbox">
                                            <input class="custom-control-input" type="checkbox" id="check-all-bulk-student" v-model="form.student_approval_status.checked_all" v-on:change="check_all_student_approval_status(true)">
                                            <label class="custom-control-label" for="check-all-bulk-student"></label>
                                        </div>
                                        <input type="checkbox" v-model="selectAll">
                                    </th> -->
                                    <th class="px-1 text-right" width="8%">Actions</th>
                                    <!-- <th class="px-1" width="1%"></th> -->
                                </tr>
                            </thead>
                            <tbody v-if="agentStudentListData && agentStudentListData.length > 0">
                                <template v-for="(item, index) in agentStudentListData" :key="index">
                                    <!-- <tr :key="index" :class="showDomicile(item) ? 'bg-light-orange' : ''"> -->
                                    <!-- <tr :key="index" :class="checkNotInTerritory(item)"> -->
                                    <tr>
                                        <td class="px-1" v-if="disabled != true">
                                            <div class="d-flex align-items-center">
                                                <b-form-checkbox
                                                    v-if="item.agent_tagged_status != null && item.student_enrollment_status != null"
                                                    :id="'io_status'+index"
                                                    class="ml-25"
                                                    v-model="item.batch_checked"
                                                    @change="studentItemPushForIOStatus(item)"
                                                    >
                                                </b-form-checkbox>
                                            </div>
                                        
                                        </td>
                                        <td class="px-50 text-center">
                                            <span  v-html="index + pagination.slOffset"></span>
                                        </td>
                                        <td class="px-1 text-center">
                                            <i v-if="item.verified_at" class="fa fa-check-square-o text-success" v-tooltip="'Auto Verified'"></i>
                                        </td>
                                        <td class="px-1 student-detail">
                                            <div class="d-flex justify-content-left align-items-center cursor-pointer">
                                                <!-- <div class="avatar-wrapper">
                                                    <div class="avatar mr-1">
                                                        <b-avatar variant="primary" :text="avatarText(item.student_name)"></b-avatar>
                                                    </div>
                                                </div> -->
                                                <div @click="editData(item)" class="avatar-wrapper">
                                                    <div class="avatar mr-1 position-relative" v-tooltip="cn(item, 'country.name', '')">
                                                    <!-- <i v-if="item.recruitment_market_type" v-tooltip="'Not in Recruitment Territory'" class="fa fa-exclamation-triangle text-warning position-absolute top-0 start-100 translate-middle domicile_icon"></i> -->
                                                        <img v-if="item.country" :src="item.flag_url" height="32" width="32">
                                                    </div>
                                                </div>
                                                <!-- <span v-if="showDomicile(item)" v-tooltip="'Not in Recruitment Territory'" class="text-danger font-weight-bold p-50 mr-1" v-html="'!'"></span> -->
                                                <div class="d-flex flex-column">
                                                    <div @click="editData(item)" class="text-dark">
                                                        <span class="font-weight-bold" style="font-size: 12px" v-html="item.student_name">
                                                        </span>
                                                    </div>
                                                    <small @click="editData(item)" class="emp_post text-muted" >

                                                        <!-- <template v-if="item.student_dob">
                                                            <span v-html="dDate(item.student_dob)"></span>
                                                        </template> -->

                                                        <!-- <span v-html="item.funding_source"></span> -->
                                                    </small>
                                                    <small class="text-truncate align-middle">

                                                        <span v-if="item.uni_ref_no" style="font-size: 100%" class="badge badge-pill badge-light-primary font-size-10 cursor-pointer" v-tooltip="'Student ID'">
                                                            <strong v-html="item.uni_ref_no"></strong>
                                                        </span>
                                                        <span v-if="item.ucas_id" style="font-size: 100%" class="badge badge-pill badge-light-secondary font-size-10 cursor-pointer" v-tooltip="'Ucas ID'">
                                                            <strong v-html="item.ucas_id"></strong>
                                                        </span>

                                                        <span v-if="cn(item, 'agent_branch.branch_banner_code')" class="agent-branch badge badge-pill badge-light-warning ml-25" v-tooltip="'Branch: '+ item.agent_branch.branch_name">
                                                            {{ item.agent_branch.branch_banner_code }}
                                                        </span>

                                                        <i v-if="item.duplicate_exists && item.dispute_status > 0 && item.dispute_status < 11" @click="gotoDisputeListPage(item)" class="fa fa-exclamation-triangle ml-25 text-warning" aria-hidden="true" v-tooltip="'Dispute Case Exists'"></i>

                                                    </small>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="px-1">
                                            <!-- <span class="text-truncate align-middle cursor-pointer" style="font-size: 13px">
                                                <span v-tooltip="item.subject" v-html="item.subject"></span>
                                            </span> -->
                                            <span v-if="item.programme" class="align-middle cursor-pointer d-block" style="font-size: 13px">
                                                <span v-tooltip="item.programme.name" v-html="limit_str(item.programme.name, 55)"></span>
                                            </span>

                                            <!-- <small class="emp_post text-muted d-block" v-html="cn(item, 'course_level.name', '-')"></small> -->
                                            <small class="badge badge-pill badge-light-blue font-size-10" v-html="cn(item, 'course_level.name', '')" v-tooltip="'Course Level'"></small>

                                            <small class="badge badge-pill badge-light-warning font-size-10 ml-50"
                                                v-if="cn(item, 'programme.course_type.code', '') == 'uni_course_type_medicine' || cn(item, 'programme.course_type.code', '') == 'uni_course_type_aviation' || cn(item, 'programme.course_type.code', '') == 'uni_course_type_distance_learning'"
                                                v-html="cn(item, 'programme.course_type.name', '')" v-tooltip="'Course Type'">
                                            </small>

                                            <!-- <template v-if="item.is_partner">
                                                <span
                                                    v-for="pp in item.pathway_providers"
                                                    class="badge badge-pill badge-lemon font-size-10 ml-50 mr-50"
                                                >
                                                    {{ pp.toUpperCase() }}
                                                </span>
                                            </template> -->

                                            <template v-if="item.is_partner">                                                    
                                                <span v-for="pp in item.pathway_providers" class="badge badge-pill font-size-10 ml-50" style="color: #073B3A; background-color: rgba(7, 59, 58, .2);">
                                                    {{ pp.toUpperCase() }}
                                                </span>
                                            </template>

                                            <!-- <span class="badge badge-pill badge-light-warning font-size-10 ml-50" v-if="item.is_presessional" v-html="'Pre Sessional'" v-tooltip="'Pre Sessional'"></span> -->

                                            <!-- Commission type related badges -->

                                            <span class="badge badge-pill badge-light-uclan font-size-10 ml-50" v-if="show_commission_type_badge(item) && item.uclan_commission_type=='retake'" v-html="humanize(item.uclan_commission_type)" v-tooltip="humanize(item.uclan_commission_type)"></span>

                                            <span class="badge badge-pill badge-purple font-size-10 ml-50" v-else-if="show_commission_type_badge(item) && item.uclan_commission_type=='returning'" v-html="humanize(item.uclan_commission_type)" v-tooltip="humanize(item.uclan_commission_type)"></span>

                                            <span class="badge badge-pill badge-light-uclan font-size-10 ml-50" v-else-if="show_commission_type_badge(item) && item.uclan_commission_type=='previously_Paid'" v-html="'Previously Claimed'" v-tooltip="cn(item, 'prevoiusly_paid_as.intake.name', 'Previously Claimed')"></span>

                                            <!-- <span class="badge badge-pill badge-light-info font-size-10 ml-50" v-else-if="show_commission_type_badge(item)" v-html="humanize(item.uclan_commission_type)" v-tooltip="humanize(item.uclan_commission_type)"></span> -->

                                            <span class="badge badge-pill badge-light-info font-size-10 ml-50" v-if="item.comm_calculated_on" v-html="humanize(item.comm_calculated_on)" v-tooltip="'Commission Calculated On'"></span>

                                            <span class="badge badge-pill badge-light-primary font-size-10 ml-50" v-if="item.partner_college" v-html="item.partner_college"></span>

                                            <!-- <span v-if="item.ncuk_agent" class="badge badge-pill font-size-10 ml-50" style="color: #073B3A; background-color: rgba(7, 59, 58, .2);">
                                                NCUK Centre
                                            </span> -->

                                            <!-- End of commission type related badges -->

                                        </td>
                                        <td class="px-1">
                                            <small class="text-truncate align-middle float-right" v-html="'£ ' + float2(item.tuition_fee)"></small><br>
                                            <small
                                                v-if="item.comm_tuition_fee > 0 && item.tuition_fee!=item.comm_tuition_fee"
                                                class="text-truncate align-middle float-right" v-html="'£ ' + float2(item.comm_tuition_fee)"
                                            ></small>
                                            <!-- <small class="emp_post text-truncate align-middle float-right" v-html="'£ ' + float2(item.scholarship)"></small><br>
                                            <small class="text-truncate align-middle float-right" v-html="'£ ' + getComTuition(item)"></small> -->
                                        </td>
                                        <td class="px-1">
                                            <div>
                                                <small
                                                    class="text-truncate align-middle d-block text-right"
                                                    v-if="item.commission_amount_type && item.commission_amount_type=='no_commission'"
                                                >-</small>

                                                <span
                                                    class="badge badge-light-primary font-size-10 float-right"
                                                    v-if="item.commission_amount_type && item.commission_amount_type=='no_commission' && item.uclan_commission_type=='aviation'"
                                                >No Comm</span>

                                                <span
                                                    class="badge badge-light-primary font-size-10 float-right"
                                                    v-else-if="item.commission_amount_type && item.commission_amount_type=='no_commission'"
                                                >N/A</span>

                                                <small class="text-truncate align-middle d-block text-right" v-else v-html="'£ ' + item.commission"></small>

                                                <small
                                                    class="emp_post text-truncate align-middle float-right"
                                                    v-if="item.commission_amount_type && item.commission_amount_type=='percentage'"
                                                    v-html="float2(item.commission_percentage)+'%'"
                                                ></small>
                                                <small v-if="item.commission_overwrite" class="mr-25 float-right hand" v-tooltip="'Commission Overwritten'">
                                                    <i class="fa fa-info-circle"></i>
                                                </small>
                                                <span
                                                    class="badge badge-light-primary font-size-10 float-right"
                                                    v-if="item.commission_amount_type && item.commission_amount_type=='amount'"
                                                >Flat</span>
                                            </div>
                                        </td>
                                        <td class="text-center">
                                            <i v-if="item.enquiry_detail" class="fa fa-sticky-note ml-25 text-info hand" v-on:click="show_enquiry_details(item)"></i>
                                        </td>
                                        <td class="px-1">
                                            <div class="d-flex">
                                                <!-- <b-dropdown size="sm" style="min-width: 90px" :variant="'outline-' + agent_status_color(item)" :disabled="disabled"> -->
                                                <b-dropdown size="sm" style="min-width: 90px" :variant="'outline-' + agent_status_color(item)" :disabled="listStatusCompleted || !accessForAccountManagerOrSystemOrSuperAdmin() || disputeCheck(item)">
                                                    <template #button-content>
                                                        <small style="font-size: 10px; font-weight: 700" v-html="agent_status_name(item)"></small>
                                                    </template>
                                                    <b-dropdown-item href="javascript:void(0)" v-for="dropdown in agentTaggedStatuses" v-on:click="agentStatusUpdate(item, dropdown)" :key="dropdown.id">
                                                            <small :class="'text-' + dropdown.color" v-html="dropdown.name"></small>
                                                    </b-dropdown-item>
                                                </b-dropdown>
                                                <div v-if="item.agent_remarks">
                                                    <i :class="'fa fa-info-circle ml-50 text-' + agent_status_color(item)" v-if="item.agent_remarks.remarks" v-tooltip="item.agent_remarks.remarks"></i>
                                                    <i :class="'fa fa-info-circle ml-50 text-' + agent_status_color(item)" v-if="item.agent_remarks.remarks_date" v-tooltip="item.agent_remarks.remarks_date"></i>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="px-1">
                                            <div class="d-flex">
                                                <b-dropdown size="sm" style="min-width: 90px" :variant="'outline-' + enroll_status_color(item)" :disabled="listStatusCompleted || !accessForAccountManagerOrSystemOrSuperAdmin() || disputeCheck(item)">
                                                    <template #button-content>
                                                        <small style="font-size: 10px; font-weight: 700" v-html="enroll_name(item)"></small>
                                                    </template>
                                                    <b-dropdown-item href="javascript:void(0)" v-for="dropdown in studentEnrollStatuses" v-on:click="enrollStatusUpdate(item, dropdown)" :key="dropdown.id">
                                                            <small :class="'text-' + dropdown.color" v-html="dropdown.name"></small>
                                                        </b-dropdown-item>
                                                </b-dropdown>
                                                <div v-if="item.student_remarks">
                                                    <i :class="'fa fa-info-circle ml-50 text-' + enroll_status_color(item)" v-if="item.student_remarks.remarks" v-tooltip="item.student_remarks.remarks"></i>
                                                    <i :class="'fa fa-info-circle ml-50 text-' + enroll_status_color(item)" v-if="item.student_remarks.remarks_date" v-tooltip="item.student_remarks.remarks_date"></i>
                                                </div>
                                            </div>
                                        </td>
                                        <!-- <td>
                                            <span class="badge badge-pill badge-light-success" v-if="item.verified_at !== null" v-html="'Verified'"></span>
                                            <span class="badge badge-pill badge-light-warning" v-else v-html="'Unverified'"></span>
                                        </td> -->
                                        <td class="px-1">
                                            <div class="d-flex">
                                                <b-dropdown size="sm" id="dropdown_button" style="min-width: 90px;" :variant="'outline-' + io_status_color(item)" :disabled="listStatusCompleted || !accessForAccountManagerOrSystemOrSuperAdmin() || disputeCheck(item)">
                                                    <template #button-content>
                                                        <small style="font-size: 10px; font-weight: 700" v-html="io_status_name(item)"></small>
                                                    </template>
                                                    <b-dropdown-item href="javascript:void(0)" v-for="dropdown in studentIoStatuses" v-on:click="ioStatusUpdate(item, dropdown)" :key="dropdown.id">
                                                        <small :class="'text-' + dropdown.color" v-html="dropdown.name"></small>
                                                    </b-dropdown-item>
                                                </b-dropdown>
                                                <div v-if="item.io_status_remarks">
                                                    <i :class="'fa fa-info-circle ml-50 text-' + io_status_color(item)" v-if="item.io_status_remarks.remarks" v-tooltip="item.io_status_remarks.remarks"></i>
                                                    <i :class="'fa fa-info-circle ml-50 text-' + io_status_color(item)" v-if="item.io_status_remarks.remarks_date" v-tooltip="item.io_status_remarks.remarks_date"></i>
                                                </div>
                                            </div>
                                        </td>






                                        <td class="px-1" v-if="checkHaveFinanceOfficeStudent(agentStudentListData)">
                                            <div class="d-flex">
                                                <div v-if="item.finance_office_status_data">
                                                    <small class="badge badge-pill font-size-11" :class="'badge-light-' + item.finance_office_status_data.parsed_data.color" v-html="item.finance_office_status_data.name"></small>
                                                </div>
                                                <div v-if="item.fo_status_remarks">
                                                    <i :class="'fa fa-info-circle ml-50 text-' + io_status_color(item)" v-if="item.fo_status_remarks.remarks" v-tooltip="item.fo_status_remarks.remarks"></i>
                                                    <i :class="'fa fa-info-circle ml-50 text-' + io_status_color(item)" v-if="item.fo_status_remarks.remarks_date" v-tooltip="item.fo_status_remarks.remarks_date"></i>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="text-right px-1">
                                            <div class="d-flex align-item-center justify-content-end">
                                                <div v-if="permission_check('communications') && item.total_communication_count"
                                                        @click="open_list_req_with_student(item)"
                                                        class="position-relative d-inline-block hand mr-1">
                                                        <i class="fa fa-comment-o"
                                                            v-tooltip="'Communicate with the agent about the list'"></i>
                                                        <span
                                                            class="badge badge-pill badge-light-success badge-up text-success"
                                                            v-html="item.total_communication_count"></span>
                                                    </div>
                                                <b-dropdown size="sm" variant="link" class="text-dark" toggle-class="text-decoration-none" no-caret>
                                                    <template #button-content>
                                                        <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span>
                                                    </template>
                                                <b-dropdown-item href="javascript:void(0)"
                                                            v-if="permission_check('communications')"
                                                            v-on:click="open_list_req_with_student(item)">
                                                            <div class="position-relative d-inline-block mr-1">
                                                                <i class="fa fa-comment-o hand mr-50"
                                                                    v-tooltip="'Communicate with the agent about the student'"></i>
                                                                <span
                                                                    class="badge badge-pill badge-light-success badge-up text-success"
                                                                    v-html="item.total_communication_count"></span>
                                                            </div>
                                                            Communications
                                                        </b-dropdown-item>
                                                    <b-dropdown-item href="javascript:void(0)" v-if="permission_check('student_edit')" @click="editData(item)">
                                                        <i class="fa fa-pencil hand mr-50"></i> Edit
                                                    </b-dropdown-item>
                                                    <b-dropdown-item href="javascript:void(0)" v-if="permission_check('student_edit')" @click="single_verify(item)">
                                                        <i class="fa fa-retweet mr-50" aria-hidden="true"></i> Verify
                                                    </b-dropdown-item>
                                                    <b-dropdown-item href="javascript:void(0)" v-on:click="open_agent_student_activity_log(item)">
                                                        <i class="fa fa-clock-o mr-50" v-tooltip="'Activity List for the Student'"></i> Activity Log
                                                    </b-dropdown-item>
                                                </b-dropdown>
                                            </div>
                                        </td>
                                        <!-- <td>
                                            <check-circle-icon size="2x" class="text-success" v-if="item.verified_at !== null" v-tooltip="'Verified'"></check-circle-icon>
                                        </td> -->
                                    </tr>
                                </template>
                            </tbody>
                            <tbody v-else>
                                <tr>
                                    <th colspan="10" class="text-center">
                                        <span v-if="agentStudentListData === null" >Processing...</span>
                                        <span v-else >
                                            <i class="fa fa-exclamation-triangle text-danger" aria-hidden="true"></i>
                                            Found no agent data.
                                        </span>
                                    </th>
                                </tr>
                            </tbody>
                        </table>

                        
                    </div>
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

                <div class="row student_edit_sidebar_form" v-if="this.editItem">
                    <div class="col-md-6"></div>
                    <div class="col-md-6">
                        <sidebar-form
                            :show_sidebar="flag.show_edit_modal_form"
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
                                            <label for="edit_intake_name"><b>First / Given Name</b> <span class="text-danger">*</span></label>
                                            <input :disabled="disabled" type="text" v-model="editItem.first_name" class="form-control" id="edit_intake_name" placeholder="Enter First / Given Name">
                                        </div>
                                    </div>

                                    <div class="col-12">
                                        <div class="form-group">
                                            <label for="edit_intake_name"><b>Last / Family Name</b> <span class="text-danger">*</span></label>
                                            <input :disabled="disabled" type="text" v-model="editItem.last_name" class="form-control" id="edit_intake_name" placeholder="Enter Last / Family Name">
                                        </div>
                                    </div>

                                    <div class="col-12 mb-1" v-if="!editItem.io_status || editItem.io_status_code != 'student_io_status_completed'">
                                        <div class="form-row">
                                            <div class="col-6">
                                                <div class="form-group mb-0">
                                                    <label for="edit_intake_name"><b>Student ID</b> </label>
                                                    <input :disabled="disabled" type="text" v-model="editItem.uni_ref_no" class="form-control" placeholder="Enter student ID">
                                                    
                                                </div>
                                            </div>
                                            <div class="col-6">
                                                <div class="form-group mb-0">
                                                    <label for="edit_intake_name"><b>UCAS ID</b> </label>
                                                    <input :disabled="disabled" type="text" v-model="editItem.ucas_id" class="form-control" placeholder="Enter UCAS ID">
                                                </div>
                                            </div>
                                            <div class="col-12">
                                                <small> <strong>Note: </strong>Student ID and UCAS ID both can not be empty for a student.</small>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-12">
                                        <div class="form-row">
                                            <div class="col form-group">
                                                <label for="stu_course_level"><b>Course Level</b></label>
                                                <treeselect v-model="editItem.course_level_id" :options="courseLevelList" placeholder="Select course level" id="stu_course_level" autocomplete="off"/>
                                            </div>
                                            <div class="col form-group">
                                                <label for="stu_department"><b>Department</b></label>
                                                <treeselect v-model="editItem.uni_dept_id" :options="list.depts" placeholder="Select department" id="stu_department" autocomplete="off"/>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-12">
                                        <div class="form-group">
                                            <label for="stu_course"><b>Student Course </b></label>
                                            <treeselect v-model="editItem.programme_id" :options="list.courses" placeholder="Select course" id="stu_course" autocomplete="off"/>
                                        </div>
                                    </div>

                                    <div class="col-12">
                                        <div class="form-group">
                                            <label for="stu_nationality"><b>Country of Domicile </b> <span class="text-danger">*</span></label>
                                            <treeselect v-model="editItem.country_id" :options="list.countries" placeholder="Select country" id="stu_nationality" autocomplete="off"/>
                                        </div>
                                    </div>

                                    <div class="col-12 my-2">
                                        <div class="custom-control custom-switch">
                                            <input
                                                type="checkbox"
                                                class="custom-control-input"
                                                id="overwrite-comm"
                                                v-model="editItem.commission_overwrite"
                                                v-on:change="overwrite_comm_alert(editItem)"
                                            />
                                            <label class="custom-control-label" for="overwrite-comm">
                                                <strong>Overwrite Commission?</strong>
                                            </label>
                                        </div>
                                        <div class="mt-1 border rounded p-1"  v-if="editItem.commission_overwrite">
                                            <div class='row'>
                                                <div class="form-group col-4">
                                                    <label><b>Tuition Fee</b></label>
                                                    <input type="text" v-model="editItem.tuition_fee" class="form-control text-right" placeholder="Enter tuition fee"/>
                                                </div>
                                                <div class="col" style="margin-top: 3px;">
                                                    <label><b>Commission in percentage or amount</b></label>
                                                    <div class="d-flex justify-content-between align-items-center">
                                                        <b-form-checkbox switch v-model="editItem.overwrite_comm_in_amount">
                                                            <strong>&#37; or &#163;</strong>
                                                        </b-form-checkbox>
                                                        <div class="input-group" style="width: 150px;">
                                                            <input
                                                                v-if="editItem.overwrite_comm_in_amount"
                                                                type="text"
                                                                class="form-control text-right"
                                                                placeholder="Amount"
                                                                v-model="editItem.commission"
                                                            />
                                                            <input
                                                                v-else
                                                                type="text"
                                                                class="form-control text-right"
                                                                placeholder="Percentage"
                                                                v-model="editItem.commission_percentage"
                                                            />
                                                            <div class="input-group-append">
                                                                <span class="input-group-text form-control px-2">
                                                                <strong v-if="editItem.overwrite_comm_in_amount">&#163;</strong>
                                                                <strong v-else>&#37;</strong>
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>  

                                                </div>

                                            </div>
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
                <div class="row student_edit_sidebar_form" >
                    <div class="col-md-6"></div>
                    <div class="col-md-6">
                        <sidebar-form
                            :show_sidebar="flag.show_enquirey_modal_form"
                            v-on:toggle-sidebar="toggle_enquiry_modal_form()"
                            title="Edit Student" class="bg-ligther-blue scrollbar_design"
                            >
                            <div class="mb-1 card">
                                
                                <h5 class="card-header">
                                    <span class="align-middle">Remarks of {{showEnquiry.student_name}}</span>
                                </h5>
                                <div class="card-body">
                                    {{showEnquiry.enquiry_detail}}
                                </div>
                            </div>

                        </sidebar-form>
                    </div>
                </div>

                <student-list-request ref="student_list_request"/>

                <activity-log :log_data="agentStudentActivitylog" ref="agent_student_activity_log_modal"></activity-log>
                <assign-task ref="assign_task_modal"/>
                <!-- Remark here -->
                <!-- <student-remarks :list_id="list_id" ref="student_remarks_component"/> -->


    <!-- Start Top up Commission list -->
        <div class="card wait_top_up_commission mt-2" v-if="studentListOfTopUpCommission && studentListOfTopUpCommission.length > 0">
            <div class="card-body">
                <div class="row">
                    <div class="col-md-6">
                        <h3>Topup Commisions</h3>
                        <p class="mb-50"><b>Total Topup Commission: £ {{ totalTopUpCommission }}</b></p>
                    </div>
                    <div class="col-md-6 text-right">
                        <a download :href="info.topup_commission_download_url" class="btn btn-primary btn-sm waves-effect mb-75"><i data-feather='download'></i> Download</a>
                    </div>
                </div>
                <div class="table-responsive p-0">
                    <table class="table">
                        <thead class="thead-light">
                            <tr>
                                <th class="px-50" width="3%">#</th>
                                <th class="px-1" width="25%">
                                    Student Details
                                    <i v-if="studentNameAsc == 'student_unsort'" @click="getStatusWiseListData('student_unsort')" class="fa fa-sort cursor-pointer"></i>
                                    <i v-if="studentNameAsc == 'student_name'" @click="getStatusWiseListData('student_name')" class="fa fa-sort-asc cursor-pointer"></i>
                                    <i v-if="studentNameAsc == 'student_name_desc'" @click="getStatusWiseListData('student_name_desc')" class="fa fa-sort-desc cursor-pointer"></i>
                                </th>
                                <th class="px-1" width="25%">
                                    COURSE Details
                                </th>
                                <th width="10%" class="px-1">Intake</th>
                                <th width="5%" class="text-right px-1">Fees</th>
                                <th width="10%" class="text-right px-1">Commission</th>
                                <th width="15%" class="text-right px-1">Previously Claimed</th>
                                <th width="15%" class="text-right px-1">Payable Now</th>
                            </tr>
                        </thead>
                        <tbody v-if="studentListOfTopUpCommission && studentListOfTopUpCommission.length > 0">
                            <tr v-for="(item, index) in studentListOfTopUpCommission" :key="index">
                                <td class="px-50">
                                    <span  v-html="index + pagination.slOffset"></span>
                                </td>
                                <td class="px-1">
                                    <div class="d-flex justify-content-left align-items-center cursor-pointer">
                                        <div @click="editData(item)" class="avatar-wrapper">
                                            <div class="avatar mr-1 position-relative" v-tooltip="cn(item, 'country.name', '')">
                                                <img v-if="item.country" :src="item.flag_url" height="32" width="32">
                                            </div>
                                        </div>
                                        <div class="d-flex flex-column">
                                            <div @click="editData(item)" class="text-dark">
                                                <span class="font-weight-bold" style="font-size: 12px" v-html="item.student_name">
                                                </span>
                                            </div>
                                            <small @click="editData(item)" class="emp_post text-muted" >
                                            </small>
                                            <small class="text-truncate align-middle cursor-pointer">
                                                <span style="font-size: 100%" class="badge badge-pill badge-light-primary font-size-10" v-tooltip="'Student ID'">
                                                    <strong v-html="item.uni_ref_no"></strong>
                                                </span>
                                                <i v-if="item.duplicate_exists && item.dispute_status > 0 && item.dispute_status < 11" @click="gotoDisputeListPage(item)" class="fa fa-exclamation-triangle ml-50 text-warning" aria-hidden="true" v-tooltip="'Dispute Case Exists'"></i>
                                            </small>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-1">
                                    <span v-if="item.programme_name" class="align-middle cursor-pointer d-block" style="font-size: 13px">
                                        <span v-tooltip="item.programme_name" v-html="limit_str(item.programme_name, 55)"></span>
                                    </span>

                                    <small class="badge badge-pill badge-light-blue font-size-10" v-html="cn(item, 'course_level.name', '')" v-tooltip="'Course Level'"></small>
                                    <small class="badge badge-pill badge-light-warning font-size-10 ml-50" v-if="cn(item, 'programme.course_type.code', '') == 'uni_course_type_medicine' || cn(item, 'programme.course_type.code', '') == 'uni_course_type_aviation'" v-html="cn(item, 'programme.course_type.name', '')" v-tooltip="'Course Type'"></small>
                                    <span class="badge badge-pill badge-light-warning font-size-10 ml-50" v-if="item.is_partner && item.partner_institute" v-html="item.partner_institute.short_name" v-tooltip="item.partner_institute.name"></span>

                                    <!-- <span class="badge badge-pill badge-light-warning font-size-10 ml-50" v-if="item.is_presessional" v-html="'Pre Sessional'" v-tooltip="'Pre Sessional'"></span> -->

                                </td>
                                <td class="px-1">
                                    <small class="text-truncate align-middle" v-if="item.intake" v-html="item.intake.name"></small><br>
                                </td>
                                <td class="px-1">
                                    <small class="text-truncate align-middle float-right" v-html="'£ ' + float2(item.tuition_fee)"></small><br>
                                </td>
                                <td class="px-1">
                                    <small class="text-truncate align-middle float-right" v-html="'£ ' + float2(item.current_commission_amount)"></small><br>
                                    <small v-if="item.uclan_commission_type != 'medicine'" class="emp_post text-truncate align-middle float-right" v-html="float2(item.current_commission_rate)+'%'"></small>
                                    <span class="badge badge-light-primary font-size-10 float-right" v-if="item.topup_commission_data && item.topup_commission_data.topup_type == 'medicine'">Flat</span>
                                </td>
                                <td class="px-1">
                                    <small class="text-truncate align-middle float-right" v-html="'£ ' + float2(item.previously_paid_commission)"></small><br>
                                    <small v-if="item.topup_commission_data && item.topup_commission_data.topup_type != 'medicine'" class="emp_post text-truncate align-middle float-right" v-html="float2(item.previously_rate)+'%'"></small>
                                </td>
                                <td class="px-1">
                                    <small class="text-truncate align-middle float-right" v-html="'£ ' + float2(item.payable_commission)"></small><br>
                                </td>
                            </tr>
                        </tbody>
                        <tbody v-else>
                            <tr>
                                <th colspan="9" class="text-center">
                                    <span v-if="agentStudentListData === null" >Processing...</span>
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
                        v-model="paginationCustom.currentPage"
                        pills
                        :per-page="paginationCustom.perPage"
                        :total-rows="paginationCustom.totalRows"
                        @input="searchData"
                        >
                    </b-pagination>
                </div>
            </div>
        </div>
    <!-- End Top up Commission list -->


            </div>
            <div v-else>
                <div class="card">
                    <div class="row">
                        <div class="col-md-12 text-center">
                            <h4 class="text-gray p-5">Loading...</h4>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </section>
</template>

<script>
import feather from 'feather-icons';

import { BPagination, BDropdown, BDropdownItem, BFormCheckbox } from 'bootstrap-vue-next'
import SidebarForm from '../../SidebarForm';
import swal from 'bootstrap-sweetalert';
import moment from 'moment';
import Swal from 'sweetalert2'
// import flatPickr from 'vue-flatpickr-component';
import Treeselect from '@riophae/vue-treeselect';
// import { UserPlusIcon, ListIcon} from 'vue-feather-icons';
import { UserPlusIcon } from 'vue-feather-icons';
import StudentListRequest from '../Partials/StudentListRequest.vue';
import Hashids from 'hashids';
import ActivityLog from '../Partials/ActivityLog.vue';
import AssignTask from '../Partials/AssignTask.vue';
// import StudentRemarks from '../Partials/StudentRemarks.vue';

export default{
    name: 'InternationRecruitmentStudentList',
    metaInfo: {
        titleTemplate:' %s | StudentList'
    },
    props: ['agentStudentListItem'],
    components:{
        BPagination,
        BDropdown,
        BDropdownItem,
        BFormCheckbox,
        SidebarForm,
        // flatPickr,
        Treeselect,
        UserPlusIcon,
        // ListIcon,
        StudentListRequest,
        // BTabs,
        // BTab,
        // VueEditor,
        ActivityLog,
        AssignTask,
        // StudentRemarks
    },
    data:()=>{
        return {
            studentNameAsc: 'student_unsort',
            courseNameAsc: 'course_unsort',
            listStatusCompleted: false,
            list:{
                user_types:[],
                depts:[],
                courses:[],
                countries:[]
            },
            userTreeselect: [],
            asVisitorListInfo: [],
            statusGroupList: [],
            courseLevelList: [],
            programmeList: [],
            list_id: null,
            intake_id: null,
            activeItem: 'zero',
            pagination: {
                currentPage: 1,
                totalRows: 0,
                perPage: 50,
                slOffset: 1
            },
            agentListInfo: [],
            agentStudentListActivitylog: [],
            agentStudentActivitylog: [],
            agentStudentListData: null,
            studentListOfTopUpCommission: null,
            totalTopUpCommission: 0,
            totalAgentStudent: 0,
            totalCommissionAmount: 0,
            agentListStudentCount: {
                total_students: 0,
                total_student_tagged: 0,
                total_student_not_tagged: 0,
                total_student_untagged: 0,
                total_student_verified: 0,
                total_student_unverified: 0,
                total_tagged_and_enrolled: 0,
                total_student_declined: 0,
            },
            // agentStudentListItem: {},
            flag: {
                show_agent_form:false,
                show_list_comment_form: false,
                show_edit_modal_form: false,
                show_enquirey_modal_form: false,
                show_modal_agent_student_list_activity_log: false,
                show_modal_agent_student_activity_log: false,
                show_filter: false,
            },
            disabled: false,
            completeButtonShow: false,
            allStudentIoStatusApproved: false,
            studentIoStatusOnHold: false,
            sendStudentButtonShow: false,
            form: {
                student_approval_status: {
                    checked_all: false,
                    agent_student_ids: []
                },
                list_comment:{
                    visible_type_id:'',
                    message:'',
                    list_id:'',
                    student_id:''
                },
                student_remarks: {
                    agent_compnay_id: '',
                    as_list_id: '',
                    as_id: '',
                    remarks: '',
                    remarks_type: 'university',
                }
            },
            selected: [],
            editItem: {},
            showEnquiry: {},
            approvalStudentIds: [],
            info:{
                intake:{
                    name: ''
                },
                download_url:'#',
                topup_commission_download_url:'#',
                review_reason:'',
                regular_comm_percentage: null,
                previous_medic_as: 0
            },
            ioStatuses:[],
            enroll_statuses:[],
            student_io_statuses:[],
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
            countryList: [],
            search: {
                course_level_id: null,
                country_id: null,
                uni_ref_no: '',
                ucas_id: '',
                first_name: '',
                last_name: '',
                start_date: '',
                submission_status_id: null,
                funding_source: null,
                intake_id: null,
                list_id: null,
                verification_status: null,
                course_type_id: null,
                agent_tagged_status: null,
                student_enrollment_status: null,
                io_status: null,
                status: '',
            },
            bodyContentCustomToolbar: [
                ["bold", "italic", "underline", "link"],
                [{ list: "ordered" }, { list: "bullet" }],
            ],
            io_select_student: [],
            batch_checked: false,
            batch_all: false,
            comm_structure: [],
        };
    },
    methods:{
        submitted_list_init_data: async function(){

            let ref=this;
            let url=ref.url('api/v1/uni/ajax/subitted_list_init_data');
            let jq=ref.jq();

            try{

                let res=await jq.get(url);
                ref.list.depts=res.data.depts;
                ref.list.courses=res.data.courses;
                ref.list.countries=res.data.countries;
                
            }catch(error){
                console.log(error);
            }

        },
        getListStatusName: function (agentListInfo) {
            if (agentListInfo.intake_id > 4){
                if (agentListInfo.list_status_info) {
                    return agentListInfo.list_status_info.name
                } else {
                    return ''
                }
            } else {
                if (agentListInfo.list_status == 129) {
                    return 'Notified Agent'
                } else if (agentListInfo.list_status == 123) {
                    return 'Completed'
                } else {
                    if (agentListInfo.list_status_info) {
                        return agentListInfo.list_status_info.name
                    } else {
                        return ''
                    }
                }
            }
        },
        listStatusCheck: function (agentListInfo) {
            if (agentListInfo.list_status_info){
                if (agentListInfo.list_status_info.code == 'as_list_status_completed' || agentListInfo.list_status_info.code == 'as_list_status_new' || agentListInfo.list_status_info.code == 'as_list_status_hold') {
                    return true
                } else {
                    return false
                }
            } else {
                return false
            }
        },
        listStatusCheckWithoutInProcess: function (agentListInfo) {
            if (agentListInfo.list_status_info){
                if (agentListInfo.list_status_info.code == 'as_list_status_completed') {
                    return true
                } else {
                    return false
                }
            } else {
                return false
            }
        },
        getCommissionAmount: function (item) {
            return this.float2((item.tuition_fee * item.topup_commission_data.current_commission)/100)
        },
        getPayableCommission: function (item) {
            const currentCommissionAmount = this.float2((item.tuition_fee * item.topup_commission_data.current_commission)/100)
            return (parseFloat(currentCommissionAmount) - parseFloat(item.commission))
        },
        nonAccessAccountManager: function () {
            if (this.cn(this.$store.state, 'site.auth_user', null)) {
                if (this.cn(this.$store.state, 'site.auth_user.user_role.role.role_code', null) == 'system_admin' || this.cn(this.$store.state, 'site.auth_user.user_role.role.role_code', null) == 'super_admin') {
                 return true
                } else if (this.permission_check('update_agent_student_and_ir_status')) {
                    return true
                } else {
                    return false
                }
            } else {
                return false
            }
        },
        accessForAccountManagerOrSystemOrSuperAdmin: function () {
            if (this.cn(this.$store.state, 'site.auth_user', null)) {
                if (this.cn(this.$store.state, 'site.auth_user.user_role.role.role_code', null) == 'system_admin' || this.cn(this.$store.state, 'site.auth_user.user_role.role.role_code', null) == 'super_admin') {
                 return true
                } else if (this.cn(this.$store.state, 'site.auth_user.id', 'auth') == this.cn(this.agentListInfo, 'agent_company.account_manager_id')) {
                    return true
                } else if (this.permission_check('update_agent_student_and_ir_status')) {
                    return true
                } else {
                    return false
                }
            } else {
                return false
            }
        },
        disputeCheck: function (item) {
            if (item.duplicate_exists && item.dispute_status > 0 && item.dispute_status < 11) {
                return true
            } else {
                return false
            }
        },
        getRemarksDate: function (dateValue) {
            if (dateValue) {
                return this.dDate(dateValue)
            } else {
                return ''
            }
        },
        gateway_count_student_by_statuses: async function(){

            var ref=this;
            var jq=ref.jq();
            var url=ref.url('api/v1/university/ajax/gateway_count_student_by_statuses');

            try {

                var res=await jq.get(url, { list_id: this.hash_id(this.$route.params.id, false)[0] });
                ref.ss_counter=res.data.ss_counter;

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }

        },
        getAgentStudentListCodeByListId: async function(){

            var ref=this;
            var jq=ref.jq();

            if (!ref.$route.params.id) {
               this.$router.push({ name: 'IntakeWiseAgentList' })
            } else {
                this.list_id = this.hash_id(this.$route.params.id, false)[0]
                if (!this.list_id) {
                    this.$router.push({ name: 'IntakeWiseAgentList', params: { id: this.list_id } })
                }
                this.intake_id = this.hash_id(this.$route.params.intake_id, false)[0]
                if (!this.intake_id) {
                    this.$router.push({ name: 'IntakeWiseAgentList', params: { id: this.list_id } })
                }
                // console.log('this.list_id', this.list_id)
            }

            // try {
            //     const params = Object.assign({}, { list_id: this.list_id })
            //     var res = await jq.get(ref.url('api/v1/university/ajax/get_agent_wise_student_list_code'), params);
            //     this.agentStudentListItem = res.data.item

            // } catch (err) {
            //     ref.alert(ref.err_msg(err), 'error');
            // }

            try {
                const params = Object.assign({}, { list_id: this.list_id })
                await jq.post(ref.url('api/v1/university/ajax/store_agent_student_list_visitor_information'), params);

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        getAgentStudentListVisitorList: async function(){

            var ref=this;
            var jq=ref.jq();

            try {
                const params = Object.assign({}, { list_id: this.list_id })
                var res = await jq.get(ref.url('api/v1/university/ajax/get_agent_student_list_visitor_information'), params);
                this.asVisitorListInfo = res.data.list

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        getCourseLevelList: async function(){

            var ref=this;
            var jq=ref.jq();
            try {
                var res = await jq.get(ref.url('api/v1/university/ajax/get_university_course_level_list'));
                this.courseLevelList = res.data.list.map(item => {
                    return {
                        id: item.course_level.id,
                        label: item.course_level.name
                    }
                });

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        getStatusesByGroup: async function(){

            var ref=this;
            var jq=ref.jq();
            try {
                var res = await jq.get(ref.url('api/v1/university/ajax/get_status_groups_with_statuses'));
                this.statusGroupList = res.data.status_groups
                // console.log('this.statusGroupList', this.statusGroupList)
                // this.ioStatuses = res.data
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        getProgrammeList: async function () {
            var ref=this;
            var jq=ref.jq();
            try {
                ref.wait_me('.user-role-table');
                var res = await jq.get(ref.url('api/v1/uclan/ajax/get_dropdown_course_list'));
                if (res.data.list && res.data.list.length) {
                    this.programmeList = res.data.list.map(item => {
                        return {
                            id: item.id,
                            label: item.name
                        }
                    })
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.user-role-table', 'hide');
            }
        },
        clearAllStudentBatchCheckedValue: async function () {
            var ref=this;
            var jq=ref.jq();
            try {
                const params = {clear_all: 'clear_all'}
                await jq.post(ref.url('api/v1/uclan/ajax/clear_all_student_batch_check_value'), params);
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        studentItemPushForIOStatus: async function (item) {
            var ref=this;
            var jq=ref.jq();
            item.batch_checked != item.batch_checked
            try {
                const params = { id: item.id }
                await jq.post(ref.url('api/v1/uclan/ajax/update_student_batch_check_value'), params);
                // this.getInternationListData()
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        studentItemPushForIOStatusAll: async function () {
            var ref=this;
            var jq=ref.jq();
            try {
                this.batch_all != this.batch_all
                const params = { list_id: this.agentListInfo.id, batch_all: this.batch_all }
                await jq.post(ref.url('api/v1/uclan/ajax/update_all_student_batch_check_value'), params);

                this.getInternationListData()
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        checkHaveFinanceOfficeStudent: function (agentStudentListData) {
            if (this.agentListInfo.io_review == 1 && agentStudentListData && agentStudentListData.length) {
                const findStudent = agentStudentListData.find(student => student.finance_office_status != null)
                if (findStudent) {
                    return true
                } else {
                    return false
                }
            } else {
                return false
            }
        },
        gotoAgentProfilePage: function (item) {
            if(this.permission_check('agent_profile')) {
                // this.$router.push({ name: 'AgentProfile', params: { id: this.hash_id(item.agent_company_id) } })
                let routeData = this.$router.resolve({name: 'AgentProfile', params: { id: this.hash_id(item.agent_company_id) }});
                window.open(routeData.href, '_blank');
            }
        },
        ClearSearchData () {
            this.search.course_level_id = null
            this.search.country_id = null
            this.search.uni_ref_no = ''
            this.search.ucas_id = ''
            this.search.first_name = ''
            this.search.last_name = ''
            this.search.start_date = ''
            this.search.submission_status_id = null
            this.search.funding_source = null
            this.search.intake_id = null
            this.search.verification_status = null
            this.search.agent_tagged_status = null
            this.search.student_enrollment_status = null
            this.search.io_status = null
            this.search.course_type_id = null
            this.search.status = ''
            this.searchData()
            // this.getStatusWiseListData()
        },
        checkNotInTerritory: function(item){
            if(item.recruitment_market_type) {
                if (!item.io_status) {
                    return 'bg-light-orange'
                } else {
                    return ''
                }
            } else {
                return ''
            }
        },
        open_assign_task_modal: function(agent_student_list){
            if(!this.permission_check('task_add')) {
                return;
            }
            this.$refs.assign_task_modal.getListData(agent_student_list);
        },
        toggle_filter : function(){
            this.flag.show_filter=!this.flag.show_filter;
        },
        gotoDisputeListPage: function (item) {
            // this.$router.push(`/gateway/dispute-list/${item.uni_ref_no}`)
            // this.$router.push({ name: 'DisputedStudentList', params: { uni_ref_no: item.uni_ref_no } })
            let routeData = this.$router.resolve({ name: 'DisputedStudentListByIntake', query: {
                uni_ref_no: item.uni_ref_no,
                ucas_id: item.ucas_id,
                list_id: this.hash_id(item.list_id),
                intake_id: this.hash_id(item.intake_id),
            }})

            window.open(routeData.href, '_blank');
        },
        open_agent_student_list_activity_log: async function () {
            var ref=this;
            var jq=ref.jq();
            this.agentStudentActivitylog = []
            this.$refs.agent_student_activity_log_modal.show_modal()

            try {
                const params = { list_id: this.list_id }
                var res = await jq.get(ref.url('api/v1/university/ajax/get_student_list_activity_log'), params);
                if (res.data.data.length) {
                    this.agentStudentActivitylog = res.data.data
                } else {
                    this.agentStudentActivitylog = null
                }

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        open_agent_student_activity_log: async function (item) {
            var ref=this;
            var jq=ref.jq();
            this.agentStudentActivitylog = []
            this.$refs.agent_student_activity_log_modal.show_modal()

            try {
                const params = Object.assign({}, item)
                var res = await jq.get(ref.url('api/v1/university/ajax/get_student_activity_log_by_model_id'), params);
                 if (res.data.data.length) {
                    this.agentStudentActivitylog = res.data.data
                } else {
                    this.agentStudentActivitylog = null
                }

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        editData: async function (item) {
            if(!this.permission_check('student_edit') && !this.accessForAccountManagerOrSystemOrSuperAdmin()) {
                return;
            }

            if(this.listStatusCompleted || !this.accessForAccountManagerOrSystemOrSuperAdmin()) {
                return false;
            }
            // if (!this.disabled) {
                // console.log(item);
                this.editItem = JSON.parse(JSON.stringify(item));
                console.log(this.editItem);
                
                this.editItem.dob = moment(this.editItem.dob).format("DD MMM YYYY");
                this.flag.show_edit_modal_form = !this.flag.show_edit_modal_form;

                if(this.editItem.commission_percentage < 1){
                    await this.fetch_student_uni_commission(this.editItem);
                }
            // }
        },
        toggle_modal_form: function(){
            this.flag.show_edit_modal_form = !this.flag.show_edit_modal_form;
        },
        show_enquiry_details: async function (item) {
                
                this.showEnquiry = JSON.parse(JSON.stringify(item));
                this.flag.show_enquirey_modal_form = !this.flag.show_enquirey_modal_form;
        },
        toggle_enquiry_modal_form: function(){
            this.flag.show_enquirey_modal_form = !this.flag.show_enquirey_modal_form;
        },
        async searchData () {
            this.getInternationListData()
        },
        setActive: function (menuItem) {
            this.activeItem = menuItem // no need for Vue.set()
        },
        isActive: function (menuItem) {
            return this.activeItem === menuItem
        },
        check_all_student_approval_status: function(check_all=false) {

            var ref=this;
            var send_form = ref.form.student_approval_status;

            // ref.sendStudentButtonShow = !ref.sendStudentButtonShow
            // console.log('check_all', check_all)

            if (check_all) {
                if (send_form.checked_all) {
                   ref.agentStudentListData.forEach(row => {
                        if (row.verified_at != null) {
                            send_form.agent_student_ids.push(row.id);
                        }
                   });
                } else send_form.agent_student_ids = [];

                send_form.agent_student_ids.length == this.agentStudentListData

            } else {
                var data = ref.agentStudentListData.filter(item => { item.verified_at != null })

                if (send_form.agent_student_ids.length == data.length) {
                    send_form.checked_all = true;
                } else send_form.checked_all = false;
            }

            if (send_form.agent_student_ids.length) {
                ref.sendStudentButtonShow = true
            } else {
                ref.sendStudentButtonShow = false
                send_form.checked_all = false
            }
            // console.log('send_form.agent_student_ids', send_form.agent_student_ids)
        },
        submit_to_finance_office: function(){
            if(this.permission_check('io_submit_button')) {
                const swalWithBootstrapButtons = Swal.mixin({
                    customClass: {
                        confirmButton: 'btn btn-success',
                        cancelButton: 'btn btn-danger ml-2'
                    },
                    buttonsStyling: false
                })

                swalWithBootstrapButtons.fire({
                    title: 'Send List to Finance Office?',
                    html: "Do you want to submit this list to Finance Office?<br/><br/><p style='text-align:left'>Remember, once you submit the list to the Finance Office, International Office will not be able to do further changes on this list.</p>",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonText: 'Yes',
                    cancelButtonText: 'No',
                    // reverseButtons: true
                }).then((result) => {
                    if (result.isConfirmed) {
                        this.submit_to_finance_office_confirm()
                    }
                })
            }

        },
        submit_to_finance_office_confirm: async function(){

            var ref=this;
            var jq=this.jq();

            try{
                // console.log('ref.form.student_approval_status', ref.form.student_approval_status)
                const params = { list_id: this.list_id }
                var res = await jq.post(ref.url('api/v1/uclan/ajax/agent_student_submit_to_finance_office'), params);
                // this.getAgentInfoData();
                this.getInternationListData();
                // ref.alert(res.msg);
                Swal.fire({
                    position: 'top-center',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })

            }catch(err){
                ref.alert(ref.err_msg(err), 'error')
            }finally{
                ref.wait_me('.agency-list-card', 'hide');
            }

        },
        agent_status: function(row){

            var ref=this;
            return ref.dropdownList.agent_statuses.find(each=>{
                return each.id==row.status;
            });

        },
        agent_status_update_confirmation: function(agent_id, new_status){
            this.form.agent_status_update.agent_id=agent_id;
            this.form.agent_status_update.new_status=new_status;
            this.$refs.agent_status_confirmation.show();
        },
        update_agent_status: async function(){

            this.$refs.agent_status_confirmation.hide();

            var ref=this;
            var jq=this.jq();
            var url=ref.url('api/v1/university/ajax/update_agent_status');

            try{

                ref.wait_me('.agency-list-card');
                var res=await jq.post(url, ref.form.agent_status_update);

                ref.form.agent_status_update.agent_id='';
                ref.form.agent_status_update.new_status='';
                ref.alert(res.msg);
                ref.getListData();

            }catch(err){
                ref.alert(ref.err_msg(err), 'error')
            }finally{
                ref.wait_me('.agency-list-card', 'hide');
            }

        },
        check_all_invitaion: function(check_all=false){
            this.$swal.fire({
                title: 'Are you sure?',
                text: "Do you want to accept this list from International Education Counseling Center?",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true,
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                    },
                }).then((result) => {
                    if (result.isConfirmed) {
                        this.$swal.fire(
                        'Approved!',
                        'You have been accepted.',
                        'success'
                        )

                        var ref=this;
                        var invitation_from=ref.form.student_approval_status;

                        if(check_all){

                            if(invitation_from.checked_all){
                            ref.listData.forEach(row=>{
                                invitation_from.agent_ids.push(row.id);
                            });
                            }else  invitation_from.agent_ids=[];

                        }else{

                            if(invitation_from.agent_ids.length==ref.listData.length){
                                invitation_from.checked_all=true;
                            }else invitation_from.checked_all=false;
                        }
                    } else if (
                        /* Read more about handling dismissals below */
                        result.dismiss === this.$swal.DismissReason.cancel
                    ) {
                        this.$swal.fire(
                        'Cancelled',
                        'Your imaginary file is safe :)',
                        'error'
                        )
                    }
                })
        },
        uni_course_level_insert_or_delete: async function(item){

            var ref=this;
            var jq=ref.jq();
            try {
                var res = await jq.post(ref.url('api/v1/university/ajax/uni_course_level_insert_or_delete'));
                ref.alert(res.msg)

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
                item.mapped_with_uni = !item.mapped_with_uni
            }
        },
        gotoBulkVerficationUploadPage: function () {
            this.$router.push({ name: 'BulkVerficationUpload', params: { id: this.$route.params.intake_id } })
        },
        goto_agent_wise_bulk_students: function () {
            this.$router.push({ name: 'AgencyWiseBulkStudent', params: { hash: this.hash_id(this.list_id) } })
        },
        getInternationListData: async function(){

            var ref=this;
            var jq=ref.jq();

            if (!ref.$route.params.id) {
               this.$router.push({ name: 'IntakeWiseAgentList' })
            } else {
                this.list_id = this.hash_id(this.$route.params.id, false)[0]
                if (!this.list_id) {
                    this.$router.push({ name: 'IntakeWiseAgentList', params: { id: this.list_id } })
                }
                this.intake_id = this.hash_id(this.$route.params.intake_id, false)[0]
                if (!this.intake_id) {
                    this.$router.push({ name: 'IntakeWiseAgentList', params: { id: this.list_id } })
                }else{

                    var url=ref.url('api/v1/uclan/ajax/get_uni_intake_info');

                    try{
                        var intake_res= await jq.get(url, {intake_id: this.intake_id});
                        ref.info.intake=intake_res.data.intake;
                    }catch(err){
                        // console.log(err);
                    }

                    try {
                        const params = Object.assign({}, this.search, { list_id: this.list_id })
                        var response = await jq.get(ref.url('api/v1/uni/ajax/get_agent_info_by_list_id'), params);
                        this.agentListInfo = response.data.data
                        this.agentListStudentCount = response.data
                        this.agentListInfo.list_id = response.data.data.id
                        if (this.agentListInfo.io_status) {
                            this.disabled = true
                        }

                        if (response.data.data.list_status_info && response.data.data.list_status_info.code == 'as_list_status_completed') {
                            this.listStatusCompleted = true
                        }
                        // console.log('this.listStatusCompleted', this.listStatusCompleted)
                        // console.log('this.agentListInfo', this.agentListInfo)

                        this.fetch_uni_agent_commission(this.agentListInfo.id);

                    } catch (err) {
                        ref.alert(ref.err_msg(err), 'error');
                    }

                    try {
                        const params = Object.assign({}, { list_id: this.list_id })
                        var io_res = await jq.get(ref.url('api/v1/uclan/ajax/get_io_agent_all_student_io_status_completed'), params);
                        this.completeButtonShow = io_res.data.io_status_completed_all_student
                        this.allStudentIoStatusApproved = io_res.data.io_status_approved_and_tagged_all_student
                        this.studentIoStatusOnHold = io_res.data.io_status_on_hold_count

                    } catch (err) {
                        ref.alert(ref.err_msg(err), 'error');
                    }

                }
            }

            try {
                

                const params = Object.assign({}, this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage, list_id: this.list_id })
                
                ref.wait_me('.wait_me_list_data');
                var res = await jq.get(ref.url('api/v1/uni/ajax/get_international_office_agent_student_list'), params);
                this.agentStudentListData = res.data.map(item => {
                    item.domicile = item.domicile == 1 ? true : false
                    item.batch_checked = item.batch_checked == 1 ? true : false
                    item.approval_status = item.approval_status ? Object.assign({}, item.approval_status, JSON.parse(item.approval_status.data)) : ''
                    return Object.assign({}, item)
                });
                const batch_checked = this.agentStudentListData.find(item => item.batch_checked)
                if (batch_checked) {
                    this.batch_checked = true
                } else {
                    this.batch_checked = false
                }

                if (res.total) {
                    this.totalAgentStudent = res.total
                }
                // this.completeButtonShow = this.agentStudentListData.every(item => item.io_status_code == 'student_io_status_completed' || item.io_status_code == 'student_io_status_declined')
                // console.log('this.agentStudentListData', this.agentStudentListData)
                this.paginationData(res);
                this.gen_download_url();
                this.notify_medic_as();
                // console.log('listData', this.listData)

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_list_data', 'hide');
            }

            try {
                const params = Object.assign({}, this.search, { list_id: this.list_id })
                var commission_response = await jq.get(ref.url('api/v1/uni/ajax/get_international_office_student_total_comission_amount'), params);
                this.totalCommissionAmount = commission_response.data.total_commission

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        getStudentListOfTopUpCommissionData: async function(){

            var ref=this;
            var jq=ref.jq();

            try {
                this.list_id = this.hash_id(this.$route.params.id, false)[0]
                this.intake_id = this.hash_id(this.$route.params.intake_id, false)[0]
                const params = Object.assign({}, this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage, list_id: this.list_id, intake_id: this.intake_id })
                ref.wait_me('.wait_top_up_commission');
                var res = await jq.get(ref.url('api/v1/uclan/ajax/get_student_list_of_topup_commission'), params);
                this.studentListOfTopUpCommission = res.data.students.data
                // console.log('res.data.total_commission', res.data.total_commission)
                this.totalTopUpCommission = res.data.total_commission
                this.paginationCustomData(res.data.students);
                this.gen_topup_commission_download_url();
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_top_up_commission', 'hide');
            }
        },
        getStatusWiseListData: async function(status){

            var ref=this;
            var jq=ref.jq();
            if(status == 'io_status_declined'){
                this.search.io_status = 66;
            }else{
                this.search.status = status
            }
            

            if (status == 'student_unsort') {
                this.studentNameAsc = 'student_name'
            }

            if (status == 'student_name') {
                this.studentNameAsc = 'student_name_desc'
            }

            if (status == 'student_name_desc') {
                this.studentNameAsc = 'student_unsort'
            }

            if (status == 'course_unsort') {
                this.courseNameAsc = 'course_name'
            }

            if (status == 'course_name') {
                this.courseNameAsc = 'course_name_desc'
            }

            if (status == 'course_name_desc') {
                this.courseNameAsc = 'course_unsort'
            }

            try {
                const params = Object.assign({}, this.search,
                {
                    page: this.pagination.currentPage,
                    per_page: this.pagination.perPage,
                    list_id: this.list_id,
                    status: status,
                })
                ref.wait_me('.wait_me_list_data');
                var res = await jq.get(ref.url('api/v1/uni/ajax/get_international_office_agent_student_list'), params);
                this.io_status = '';
                this.agentStudentListData = res.data.map(item => {
                    item.approval_status = item.approval_status ? Object.assign({}, item.approval_status, JSON.parse(item.approval_status.data)) : ''
                    return Object.assign({}, item)
                });
                this.paginationData(res);
                this.gen_download_url();
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_list_data', 'hide');
            }

            try {
                const params = Object.assign({}, this.search, { list_id: this.list_id })
                var commission_response = await jq.get(ref.url('api/v1/uni/ajax/get_international_office_student_total_comission_amount'), params);
                this.totalCommissionAmount = commission_response.data.total_commission

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        as_list_status_name: function(){

            const status =  this.asListStatusesNewInProcessAndValidationPending.find(item=> this.agentListInfo.list_status == item.id);

            if (!status) {
                return '-'
            } else {
                return status.name
            }

        },
        as_list_status_name2: function(){

            const status =  this.asListStatuses.find(item=>{
                if (item.id == this.agentListInfo.list_status) {
                    return item
                } else {
                    return ''
                }
            });

            if (!status) {
                return '-'
            } else {
                return status.name
            }

        },
        as_list_status_color: function(){
            const status =  this.asListStatusesNewInProcessAndValidationPending.find(item=> item.id == this.agentListInfo.list_status);

            if (!status) {
                return 'secondary'
            } else {
                return status.color
            }

        },
        as_list_status_color2: function(){
            const status =  this.asListStatuses.find(item=>{
                if (item.id == this.agentListInfo.list_status) {
                    return item
                } else {
                    return ''
                }
            });

            if (!status) {
                return 'secondary'
            } else {
                return status.color
            }

        },
        agent_status_name: function(row){

            var ref=this;
            const status =  ref.agentTaggedStatuses.find(item=>{
                if (item.id == row.agent_tagged_status) {
                    return item
                }
            });
            // console.log('row', row)

            if (!status) {
                return '-'
            } else {
                return status.name
            }

        },
        agent_status_color: function(row){

            var ref=this;
            const status =  ref.agentTaggedStatuses.find(item=>{
                if (item.id == row.agent_tagged_status) {
                    return item
                }
            });

            if (!status) {
                return 'secondary'
            } else {
                return status.color
            }

        },
        enroll_name: function(row){

            var ref=this;
            const status =  ref.studentEnrollStatuses.find(item=>{
                if (item.id == row.student_enrollment_status) {
                    return item
                }
            });
            // console.log('row', row)

            if (!status) {
                return '-'
            } else {
                return status.name
            }

        },
        enroll_status_color: function(row){

            var ref=this;
            const status =  ref.studentEnrollStatuses.find(item=>{
                if (item.id == row.student_enrollment_status) {
                    return item
                }
            });

            if (!status) {
                return 'secondary'
            } else {
                return status.color
            }

        },
        io_status_name: function(row){

            var ref=this;
            const status =  ref.studentIoStatuses.find(item=>{
                if (item.id == row.io_status) {
                    return item
                }
            });
            // console.log('row', row)

            if (!status) {
                return '-'
            } else {
                return status.name
            }

        },
        io_status_color: function(row){

            var ref=this;
            const status =  ref.studentIoStatuses.find(item=>{
                if (item.id == row.io_status) {
                    return item
                }
            });

            if (!status) {
                return 'secondary'
            } else {
                return status.color
            }

        },
        asListStatusUpdate: async function(dropdown){

            if(!this.permission_check('io_status_update')) {
                return;
            }

            var ref=this;
            var jq=ref.jq();

            /*
            if (dropdown.code == 'as_list_status_completed') {

                try {
                    ref.wait_me('.agent-wise-student-list')
                    const params = Object.assign({}, { list_status: dropdown.id, code: dropdown.code, list_id: this.list_id})
                    var res = await jq.post(ref.url('api/v1/uclan/ajax/agent_student_list_all_student_io_status_check'), params);
                    if (res.data.result) {
                        const swalWithBootstrapButtons = Swal.mixin({
                            customClass: {
                                confirmButton: 'btn btn-success',
                                cancelButton: 'btn btn-danger ml-2'
                            },
                            buttonsStyling: false
                        })

                        let html_input = `Few students have IR.Status as "CEG to Pay" and "On Hold". Do you still want to complete this list?`;

                        swalWithBootstrapButtons.fire({
                            title: 'Warning',
                            html: html_input,
                            icon: 'warning',
                            showCancelButton: true,
                            confirmButtonText: 'Yes',
                            cancelButtonText: 'No',
                        }).then((result) => {
                            if (result.isConfirmed) {

                                this.asListStatusUpdateAfterCheck(dropdown)

                            }
                        })
                    } else {
                        this.asListStatusUpdateAfterCheck(dropdown)
                    }

                } catch (err) {
                    ref.alert(ref.err_msg(err), 'error');
                }
                finally {
                    ref.wait_me('.agent-wise-student-list', 'hide')
                }

            } else {
                this.asListStatusUpdateAfterCheck(dropdown)
            }
            */

            this.asListStatusUpdateAfterCheck(dropdown)

        },
        asListStatusUpdate2: async function(dropdown){
            if(!this.permission_check('io_status_update')) {
                return;
            }

            var ref=this;
            var jq=ref.jq();

            if (dropdown.code == 'as_list_status_completed') {

                try {
                    ref.wait_me('.agent-wise-student-list')
                    const params = Object.assign({}, { list_status: dropdown.id, code: dropdown.code, list_id: this.list_id})
                    var res = await jq.post(ref.url('api/v1/uclan/ajax/agent_student_list_all_student_io_status_check'), params);
                    if (res.data.result) {
                        const swalWithBootstrapButtons = Swal.mixin({
                            customClass: {
                                confirmButton: 'btn btn-success',
                                cancelButton: 'btn btn-danger ml-2'
                            },
                            buttonsStyling: false
                        })

                        let html_input = `Few students have IR.Status as "CEG to Pay" and "On Hold". Do you still want to complete this list?`;

                        swalWithBootstrapButtons.fire({
                            title: 'Warning',
                            html: html_input,
                            icon: 'warning',
                            showCancelButton: true,
                            confirmButtonText: 'Yes',
                            cancelButtonText: 'No',
                        }).then((result) => {
                            if (result.isConfirmed) {

                                this.asListStatusUpdateAfterCheck(dropdown)

                            }
                        })
                    } else {
                        this.asListStatusUpdateAfterCheck(dropdown)
                    }

                } catch (err) {
                    ref.alert(ref.err_msg(err), 'error');
                }
                finally {
                    ref.wait_me('.agent-wise-student-list', 'hide')
                }

            } else {
                this.asListStatusUpdateAfterCheck(dropdown)
            }
        },
        asListStatusUpdateAfterCheck: async function(dropdown){

            if(!this.permission_check('io_status_update')) {
                return;
            }

            let agent_related_statuses=[
                'as_list_status_hold',
                'as_list_status_completed',
                'as_list_status_notified_agent',
                'as_list_status_po_issued'
            ];

            var ref=this;
            var jq=ref.jq();

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })

            let level = 'Put Remarks';
            let placeholder = 'This is an optional field';

            let html_input='';

            if(agent_related_statuses.includes(dropdown.code)){
                html_input+='<span class="d-block mb-1">This action will send a notification to the associated agent. Please proceed with caution.</span>';
            }
            
            html_input += '<div class="form-group"><label for="usr">'+ level +':</label><input id="swal_input" type="text" class="form-control" placeholder="'+placeholder+'"></div>';

            swalWithBootstrapButtons.fire({
                title: 'Update Claim Status?',
                html: html_input,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                preConfirm: () => {
                    return [
                        document.getElementById('swal_input').value
                    ]
                }
                // reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {

                    this.asListStatusUpdateConfirm(dropdown, result.value[0])

                }
            })
        },
        asListStatusUpdateConfirm: async function(dropdown, swal_input){
            var ref=this;
            var jq=ref.jq();

            try {
                const params = Object.assign({}, { swal_input: swal_input, list_status: dropdown.id, code: dropdown.code, list_id: this.list_id})
                var res = await jq.post(ref.url('api/v1/uni/ajax/agent_student_list_status_update_v2'), params);
                this.getAgentStudentListCodeByListId();
                this.getInternationListData();
                swal("Status Update", res.msg, "success")
                ref.$emit('updateAgentStudentList')
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        agentStatusUpdate: function(item, dropdown){
            if(!this.permission_check('io_status_update')) {
                return;
            }
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })

            let level = 'Put Remarks';
            let placeholder = 'This is an optional field';
            let html_input = '<div class="form-group"><label for="usr">'+ level +':</label><input id="swal_input" type="text" class="form-control" placeholder="'+placeholder+'"></div>';

            swalWithBootstrapButtons.fire({
                title: 'Agent Status Update?',
                html: html_input,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                preConfirm: () => {
                    return [
                        document.getElementById('swal_input').value
                    ]
                }
                // reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {

                    this.agentStatusUpdateConfirm(item, dropdown, result.value[0])

                }
            })
        },
        agentStatusUpdateConfirm: async function(item, dropdown, swal_input){
            var ref=this;
            var jq=ref.jq();

            try {
                const params = Object.assign({}, item, { swal_input: swal_input, agent_tagged_status: dropdown.id, code: dropdown.code, list_id: this.list_id})
                var res = await jq.post(ref.url('api/v1/uclan/ajax/io_student_agent_tagged_status_update'), params);
                this.getInternationListData();
                // swal("Status Update", res.msg, "success")
                Swal.fire({
                    position: 'top-center',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        enrollStatusUpdate: function(item, dropdown){
            if(!this.permission_check('io_status_update')) {
                return;
            }

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })

            var level ='';
            var placeholder ='';
            var html_input ='';
            if(dropdown.code == 'student_enroll_status_enrolled'){
                level = 'Please specify Enrollment date';
                placeholder = 'Enter your Enrollment date';
                html_input = '<div class="form-group"><label for="usr">'+ level +':</label><input id="swal_input" type="date" class="form-control" placeholder="'+placeholder+'"></div>';
            }else if(dropdown.code == 'student_enroll_status_started_online'){
                level = 'Please specify Started Online date';
                placeholder = 'Enter your Started Online date';
                html_input = '<div class="form-group"><label for="usr">'+ level +':</label><input id="swal_input" type="date" class="form-control" placeholder="'+placeholder+'"></div>';
            }else if(dropdown.code == 'student_enroll_status_withdrawn'){
                level = 'Please specify withdrawal reason';
                placeholder = 'Enter your withdrawal reason';
                html_input = '<div class="form-group"><label for="usr">'+ level +':</label><input id="swal_input" type="text" class="form-control" placeholder="'+placeholder+'"></div>';
            }else{
                level = 'Put Remarks';
                placeholder = 'This is an optional field';
                html_input = '<div class="form-group"><label for="usr">'+ level +':</label><input id="swal_input" type="text" class="form-control" placeholder="'+placeholder+'"></div>';
            }

            swalWithBootstrapButtons.fire({
                // title: 'Agent Status Update?',
                // html: "Are you sure to change status?",
                title: 'Student Status Update!',
                html: html_input,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                // input: 'text',
                // inputLabel: level,
                // inputPlaceholder: placeholder
                // reverseButtons: true
                preConfirm: () => {
                    return [
                    // document.getElementById('enrollment_date').value,
                    document.getElementById('swal_input').value
                    ]
                }
            }).then((result) => {
                if (result.isConfirmed) {

                    this.enrollStatusUpdateConfirm(item, dropdown, result.value[0])

                }
            })
        },
        enrollStatusUpdateConfirm: async function(item, dropdown, swal_input){
            var ref=this;
            var jq=ref.jq();

            try {

                const params = Object.assign({}, item, {student_enrollment_status: dropdown.id, code: dropdown.code, swal_input: swal_input})
                var res = await jq.post(ref.url('api/v1/uclan/ajax/enroll_student_status_update'), params);
                this.getInternationListData();
                // swal("Status Update", res.msg, "success")
                Swal.fire({
                    position: 'top-center',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        ioStatusUpdate: function(item, dropdown){
        
            if(!this.permission_check('io_status_update')) {
                return;
            }

            if (dropdown.code == 'student_io_status_completed') {
                if (item.agent_tagged_status_code == 'agent_tagged_status_dispute') {
                    // this.alert('You can\'t approve this student', 'error')
                    this.alert('An agent\'s status cannot be approved if there is a dispute case', 'error')
                    return;
                } else if (item.agent_tagged_status_code == 'agent_tagged_status_not_tagged') {
                    this.alert('An agent\'s status cannot be approved if not tagged properly', 'error')
                    return;
                }

                if (item.student_enrollment_status_code != 'student_enroll_status_enrolled' && item.student_enrollment_status_code != 'student_enroll_status_started_online') {
                    this.alert('Student status should be enrolled or started online for approved', 'error')
                    return;
                }
            }

            if (dropdown.code == 'student_io_status_tagged_for_future') {
                const swalWithBootstrapButtons = Swal.mixin({
                    customClass: {
                        confirmButton: 'btn btn-success',
                        cancelButton: 'btn btn-danger ml-2'
                    },
                    buttonsStyling: false
                })

                swalWithBootstrapButtons.fire({
                    title: 'Tagged For Future!',
                    html: `Are you sure you want to tagged for future student <b>${item.student_name}</b>?<br/><br/><p>Remeber, If you make IR status as tagged for future, this student will be out of this list.</p>`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonText: 'Yes',
                    cancelButtonText: 'No',
                    // reverseButtons: true
                }).then((result) => {
                    if (result.isConfirmed) {

                        this.io_status_call_by_condition(item, dropdown)

                    }
                })
            } else {
                this.io_status_call_by_condition(item, dropdown)
            }


        },
        io_status_call_by_condition: function(item, dropdown) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })

            // let level = 'Put Remarks';
            // let placeholder = 'This is an optional field';
            let level = `You are changing ir status to ${dropdown.name}`;
            let placeholder = 'Please write the reason here';
            let html_input = '<div class="form-group"><label for="usr">'+ level +':</label><input id="swal_input" type="text" class="form-control" placeholder="'+placeholder+'"></div>';

            swalWithBootstrapButtons.fire({
                title: 'IR Status Alert!',
                html: html_input,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                preConfirm: () => {
                    if (dropdown.code == 'student_io_status_declined') {
                        if (document.getElementById('swal_input').value) {
                            return [document.getElementById('swal_input').value]
                        } else {
                            // Swal.showValidationMessage('Remarks field is required for declined')
                            Swal.showValidationMessage('Reason field is required to decline')
                        }
                    } else {
                        return [document.getElementById('swal_input').value]
                    }
                }
                // reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {

                    this.ioStatusUpdateConfirm(item, dropdown, result.value[0])

                }
            })
        },
        ioStatusUpdateConfirm: async function(item, dropdown, swal_input){
            var ref=this;
            var jq=ref.jq();

            try {
                ref.wait_me('.wait_me_list_data');
                const params = Object.assign({}, item, { swal_input: swal_input, io_status: dropdown.id, code: dropdown.code})
                var res = await jq.post(ref.url('api/v1/uclan/ajax/io_student_status_update'), params);
                this.getInternationListData()
                this.getStudentListOfTopUpCommissionData()
                ref.$store.commit('siteInfo', {
                    key: 'io_status',
                    val: dropdown.code
                });
                // swal("Status Update", res.msg, "success")
                Swal.fire({
                    position: 'top-center',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_list_data', 'hide');
            }
        },
        selectedStudentsIoStatusUpdate: async function(dropdown, list_id){
            if (dropdown.code == 'student_io_status_completed') {
                var ref=this;
                var jq=ref.jq();
                try {
                    const params = { list_id: list_id, code: dropdown.code }
                    ref.wait_me('.wait_student_list')
                    const res = await jq.post(ref.url('api/v1/uclan/ajax/check_students_agent_tagged_and_enrolled_status_approved'), params);
                    if (res.data.data) {
                        const swalWithBootstrapButtons = Swal.mixin({
                            customClass: {
                                confirmButton: 'btn btn-danger',
                            },
                            buttonsStyling: false
                            })

                            swalWithBootstrapButtons.fire({
                            title: 'Failed',
                            text: res.msg,
                            icon: 'warning',
                            showCancelButton: false,
                            confirmButtonText: 'Close',
                            reverseButtons: true
                            })
                        return;
                    } else {
                        const swalWithBootstrapButtons = Swal.mixin({
                            customClass: {
                                confirmButton: 'btn btn-success',
                                cancelButton: 'btn btn-danger ml-2'
                            },
                            buttonsStyling: false
                        })

                        let level = 'Put Remarks';
                        let placeholder = 'This is an optional field';
                        let html_input = '<div class="form-group"><label for="usr">'+ level +':</label><input id="swal_input" type="text" class="form-control" placeholder="'+placeholder+'"></div>';

                        swalWithBootstrapButtons.fire({
                            title: 'IR Status Update!',
                            html: html_input,
                            icon: 'warning',
                            showCancelButton: true,
                            confirmButtonText: 'Yes',
                            cancelButtonText: 'No',
                            preConfirm: () => {
                                return [
                                // document.getElementById('enrollment_date').value,
                                document.getElementById('swal_input').value
                                ]
                            }
                            // reverseButtons: true
                        }).then((result) => {
                            if (result.isConfirmed) {

                                this.selectedStudentIoStatusUpdateConfirm(list_id, dropdown, result.value[0])

                            }
                        })
                    }

                } catch (err) {
                    ref.alert(ref.err_msg(err), 'error');
                }
                finally {
                    ref.wait_me('.wait_student_list', 'hide')
                }
            } else {

                const swalWithBootstrapButtons = Swal.mixin({
                    customClass: {
                        confirmButton: 'btn btn-success',
                        cancelButton: 'btn btn-danger ml-2'
                    },
                    buttonsStyling: false
                })

                let level = 'Put Remarks';
                let placeholder = 'This is an optional field';
                let html_input = '<div class="form-group"><label for="usr">'+ level +':</label><input id="swal_input" type="text" class="form-control" placeholder="'+placeholder+'"></div>';

                swalWithBootstrapButtons.fire({
                    title: 'IR Status Update!',
                    html: html_input,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonText: 'Yes',
                    cancelButtonText: 'No',
                    preConfirm: () => {
                        return [
                        // document.getElementById('enrollment_date').value,
                        document.getElementById('swal_input').value
                        ]
                    }
                    // reverseButtons: true
                }).then((result) => {
                    if (result.isConfirmed) {

                        this.selectedStudentIoStatusUpdateConfirm(list_id, dropdown, result.value[0])

                    }
                })

            }
        },
        selectedStudentIoStatusUpdateConfirm: async function(list_id, dropdown, swal_input){
            var ref=this;
            var jq=ref.jq();

            try {
                ref.wait_me('.wait_student_list')
                const params = Object.assign({list_id: list_id}, { swal_input: swal_input, io_status: dropdown.id, code: dropdown.code})
                var res = await jq.post(ref.url('api/v1/uclan/ajax/update_selected_student_io_status'), params);
                this.getInternationListData();
                swal("Status Update", res.msg, "success")

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_student_list', 'hide')
            }
        },
        updateFormData: async function () {

            var ref=this;
            var jq=ref.jq();
            try{

                ref.wait_me('.wait_me_edit_form');

                /* const calculated_data = {
                    commissionable_tuition_fee: this.commissionable_tuition_fee_calculate,
                    commission: this.commission_calculate,
                }
                const params = Object.assign({}, ref.editItem, calculated_data ); */

                var res = await jq.post(ref.url('api/v1/uni/ajax/update_agent_student_info'), ref.editItem);
                this.getInternationListData()
                this.toggle_modal_form()
                // ref.alert(res.msg);
                Swal.fire({
                    position: 'top-center',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_edit_form', 'hide');
            }
        },
        addIoSupervisor: function(agentListInfo){
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })

            const supervisor = this.userTreeselect.find(item => item.id == agentListInfo.io_supervisor_id)

            swalWithBootstrapButtons.fire({
                title: 'Do you want to assign this list on '+ supervisor.label + '?',
                // html: "Do you want to accept this list?",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                // reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {

                    this.addIoSupervisorConfirm(agentListInfo)

                }
            })
        },
        addIoSupervisorConfirm: async function(agentListInfo){
            var ref=this;
            var jq=ref.jq();
            try {
                var res = await jq.post(ref.url('api/v1/university/ajax/add_io_supervisor'), agentListInfo);
                this.getInternationListData()
                ref.alert(res.msg)
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        io_status_updated: async function(agentListInfo){

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Update IR status',
                html: "Do you want to change IR status of the list?",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                // reverseButtons: true
            }).then((result)=>{

                if(result.isConfirmed){
                    this.io_status_updated_confirm(agentListInfo);
                }

            });

        },
        io_status_updated_confirm: async function(agentListInfo){
            var ref=this;
            var jq=ref.jq();
            try {
                var res = await jq.post(ref.url('api/v1/university/ajax/update_io_status_in_agent_student_list'), agentListInfo);
                this.getInternationListData()
                ref.alert(res.msg)
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        open_list_requests: function(agent_student_list){
            if(this.permission_check('communications')) {
                this.$refs.student_list_request.open_list_request_form(agent_student_list);
            }
        },
        open_list_req_with_student: function(agent_student){
            if(!this.permission_check('communications')) {
                return;
            }
            this.$refs.student_list_request.open_list_req_with_student(agent_student);
        },
        open_remarks_student: function(){
            
             this.$refs.student_remarks_component.getStudentRemarksListData()
        },
        toggle_modal_agent_student_list_activity_log: function(){
            this.flag.show_modal_agent_student_list_activity_log = !this.flag.show_modal_agent_student_list_activity_log;
        },
        toggle_modal_agent_student_activity_log: function(){
            this.flag.show_modal_agent_student_activity_log = !this.flag.show_modal_agent_student_activity_log;
        },
        gen_download_url: function () {
            var ref=this;
            var jq=this.jq();
            var hash_ids  = new Hashids('sams_pay_export_hash_salt', 30);
            var institute_id = ref.store_auth_user.institute_id;
            ref.info.download_url = ref.url('download/international_office_student_list/'+hash_ids.encode(this.list_id, institute_id));
            this.search.auth_id = ref.store_auth_user.id
            var search_query = jq.param(this.search)
            ref.info.download_url += '?' + search_query

        },
        gen_topup_commission_download_url: function () {
            var ref=this;
            var jq=this.jq();
            var hash_ids  = new Hashids('sams_pay_export_hash_salt', 30);
            var institute_id = ref.store_auth_user.institute_id;
            ref.info.topup_commission_download_url = ref.url('download/export_topup_commission_student_list/'+hash_ids.encode(this.list_id, institute_id));
            this.search.auth_id = ref.store_auth_user.id
            var search_query = jq.param(this.search)
            ref.info.topup_commission_download_url += '?' + search_query
        },
        get_fo_review_reason: async function(){

            var ref=this;
            var jq=ref.jq();
            var url=ref.url('api/v1/university/ajax/io_get_fo_review_reason')

            try {

                var res = await jq.get(url, {
                    list_id: ref.list_id
                });

                ref.info.review_reason=res.data.review_reason;

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }

        },
        fetch_student_uni_commission: async function(edit_data){

            var ref=this;
            var jq=ref.jq();
            var url=ref.url('api/v1/university/ajax/fetch_student_uclan_commission');

            var qstr={
                student_id: edit_data.id,
                intake_id: edit_data.intake_id,
                agent_company_id: edit_data.agent_company.id,
                //comm_percentage: edit_data.commission_percentage
            };

            try{

                var res=await jq.get(url, qstr);
                edit_data.commission_percentage=res.data.comm_percentage;

            }catch(err){
                console.log(err);
            }

        },
        getComAmount: function (item) {
            if (item.uni_comm_percentage) {
                if(item.commission) {
                    return this.float2(item.commission)
                } else {
                    const commissionPercentage = (item.tuition_fee * (item.uni_comm_percentage/100))
                    return this.float2(commissionPercentage)
                }
            } else {
                return this.float2(item.commission)
            }
        },
        getComTuition: function (item) {
            if (item.scholarship) {
                return this.float2(item.tuition_fee - item.scholarship)
            } else {
                return this.float2(item.tuition_fee)
            }
        },
        show_commission_type_badge(item){

            let type=this.cn(item, 'uclan_commission_type', null);

            let hide_types= [
                'visa_only', 'regular', 'medicine',
                'aviation', 'ceg', 'distance_learning',
                //'level_pr', 'pre_sessional'
            ];
            // let hide_types= [];

            if(!type) return false;
            else if(!hide_types.includes(type)) return true;
            else return false;

        },
        fetch_uni_agent_commission: async function (as_list_id) {

            var ref = this;
            var jq = ref.jq();
            var url = ref.url(
                "api/v1/uni/ajax/uni_agent_commission_structure"
            );

            var qstr = {
                as_list_id: as_list_id
            };


            try {
                var res = await jq.get(url, qstr);
                ref.comm_structure = res.data.comm_structure;
                ref.info.regular_comm_percentage = res.data.regular_comm_percentage;
            } catch (err) {
                console.log(err);
            }

        },
        notify_medic_as: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.url('api/v1/uclan/ajax/count_medic_as');

            let qstr={
                as_list_id: this.agentListInfo.id
            }

            try{

                let res=await jq.get(url, qstr);

                let previous_medic_as=ref.info.previous_medic_as;

                let current_medic_as=res.data.current_medic_as;

                if(previous_medic_as > 0){

                    if(current_medic_as > 5 && current_medic_as > previous_medic_as){

                        Swal.fire({
                            title: 'Medic student increased to more than 6 students',
                            //html: "Do you want to change IR Status of the list?",
                            icon: 'info',
                            showCancelButton: false,
                            //confirmButtonText: 'Yes',
                            //cancelButtonText: 'No',
                            // reverseButtons: true
                        });

                    }else if(current_medic_as < 6 && previous_medic_as > current_medic_as){

                        Swal.fire({
                            title: 'Medic student decreased to less than 6 students',
                            //html: "Do you want to change IR Status of the list?",
                            icon: 'info',
                            showCancelButton: false,
                            //confirmButtonText: 'Yes',
                            //cancelButtonText: 'No',
                            // reverseButtons: true
                        });

                    }

                }

                ref.info.previous_medic_as=current_medic_as;

            }catch(error){

                console.log(error);

            }

        },
        overwrite_comm_alert: function(ast){

            //let ref=this;
            

            let msg={
                title:'Overwrite Default Commission',
                html:"Do you want to overwrite existing commission for this student?"
            }

            if(!ast.commission_overwrite){
                msg.title='Revert Back to Default Commission';
                msg.html="Do you want to revert back to the default commission for this student?";
            }

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: msg.title,
                html: msg.html,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                // reverseButtons: true
            }).then((result) => {
                if(!result.isConfirmed){

                    //this.io_status_updated_confirm(agentListInfo)
                    ast.commission_overwrite=!ast.commission_overwrite

                }
            });

            
        },
        filter_selected_list_status: function(statuses){

            let ref=this;

            let list_status=ref.cn(ref.agentListInfo, 'list_status', null);

            if(list_status){
                return statuses.filter(i=>i.id!=list_status);
            }else{
                return statuses;
            }

        },
        single_verify: function(item){

            if(!this.permission_check('student_edit') && !this.accessForAccountManagerOrSystemOrSuperAdmin()) {
                return false;
            }

            if(this.listStatusCompleted || !this.accessForAccountManagerOrSystemOrSuperAdmin()) {
                return false;
            }

            let ref=this;

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            });

            swalWithBootstrapButtons.fire({
                title: 'Verify selected Student?',
                html: "Do you want to verify selected student? <br> To confirm press Yes or No to cancel.",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                // reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {
                    ref.confirm_single_verify(item)
                }
            });

        },
        confirm_single_verify: async function(item){

            let ref=this;
            let jq=ref.jq();
            let url=ref.url('api/v1/uni/ajax/agent_student_single_verification');

            let f={
                id: item.id
            }

            try{
                var res = await jq.post(url, f);
                this.getInternationListData()
                ref.alert(res.msg)
            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }

        }

    },
    computed: {
        store_countries: function(){

            return this.$store.state.site.countries

        },
        treeselect_countries: function(){
            return this.store_countries.map(each=>{
                return {
                    id: each.id,
                    label: each.name
                }
            });
        },
        selectAll: {
            get: function () {
                return this.agentStudentListData ? this.selected.length == this.agentStudentListData.length : false;
            },
            set: function (value) {
                var selected = [];

                if (value) {
                    this.agentStudentListData.forEach(function (item) {
                        selected.push(item.id);
                    });
                }

                this.selected = selected;
            }
        },
        commissionable_tuition_fee_calculate: function () {
            return parseFloat(this.editItem.tuition_fee) - parseFloat(this.editItem.scholarship)
        },
        commission_calculate: function(){

            var result=this.commissionable_tuition_fee_calculate * (parseFloat(this.editItem.commission_percentage) / 100);

            if(isNaN(result)){
                return 0.00;
            }else return result.toFixed(2);

        },
        store_auth_user:function(){
            return this.cn(this.$store.state, 'site.auth_user', null);
        },
        agentTaggedStatuses: function() {
            const statusGroup = this.statusGroupList.find(item => item.code == 'agent_tagged_statuses')
            if (statusGroup) {
                return statusGroup.statuses.map(item => {
                        return Object.assign({}, item, JSON.parse(item.data))
                    })
            } else {
                return []
            }
        },
        studentEnrollStatuses: function() {
            const statusGroup = this.statusGroupList.find(item => item.code == 'student_enroll_statuses')
            if (statusGroup) {
                return statusGroup.statuses.map(item => {
                        return Object.assign({}, item, JSON.parse(item.data))
                    })
            } else {
                return []
            }
        },
        studentIoStatuses: function() {
            const statusGroup = this.statusGroupList.find(item => item.code == 'student_international_office_statuses')
            if (statusGroup) {
                return statusGroup.statuses.map(item => {
                        return Object.assign({}, item, JSON.parse(item.data))
                    })
            } else {
                return []
            }
        },
        io_statuses_treeselect: function() {
            // const filterData = this.studentIoStatuses.filter(item => item.code != 'student_io_status_on_hold')
            let list = this.studentIoStatuses.map(item => {
                return {
                    id: item.id,
                    label: item.name
                }
            })
            list.unshift({
                id: 'blank',
                label: 'Blank ( - )'
            });
            return list;
        },
        agent_tagged_statuses_treeselect: function() {
            let list = this.agentTaggedStatuses.map(item => {
                return {
                    id: item.id,
                    label: item.name
                }
            })
            list.unshift({
                id: 'blank',
                label: 'Blank ( - )'
            });
            return list;
        },
        student_enrollment_statuses_treeselect: function() {
            let list = this.studentEnrollStatuses.map(item => {
                return {
                    id: item.id,
                    label: item.name
                }
            })
            list.unshift({
                id: 'blank',
                label: 'Blank ( - )'
            });
            return list;
        },
        asListStatuses: function() {
            const statusGroup = this.statusGroupList.find(item => item.code == 'gateway_as_list_status')
            // console.log('statusGroup', statusGroup)
            var statuses = []
            if (statusGroup) {
                statusGroup.statuses.map(item => {
                    // if (item.code != 'as_list_status_new' && item.code != 'as_list_status_notified_agent') {
                    //     const data = Object.assign({}, item, JSON.parse(item.data))
                    //     statuses.push(data)
                    // }
                    if (this.completeButtonShow && !this.studentIoStatusOnHold) {
                        if (this.allStudentIoStatusApproved) {
                            if (item.code == 'as_list_status_in_process' || item.code == 'as_list_status_completed' || item.code == 'as_list_status_rejected' || item.code == 'as_list_status_adjusted_manually') {
                                const data = Object.assign({}, item, JSON.parse(item.data))
                                statuses.push(data)
                            }
                        } else {
                            if (item.code == 'as_list_status_in_process' || item.code == 'as_list_status_hold' || item.code == 'as_list_status_rejected' || item.code == 'as_list_status_adjusted_manually') {
                                const data = Object.assign({}, item, JSON.parse(item.data))
                                statuses.push(data)
                            }
                        }
                    } else {
                        if (item.code == 'as_list_status_in_process' || item.code == 'as_list_status_rejected' || item.code == 'as_list_status_adjusted_manually') {
                            const data = Object.assign({}, item, JSON.parse(item.data))
                            statuses.push(data)
                        }
                    }
                })
            }

            if (this.completeButtonShow) {
                if (this.agentListInfo.intake_id > 4) {
                    return statuses
                } else {
                    return statuses.map(item => {
                        if (item.list_status == 129) {
                            item.name == 'Notified Agent'
                        } else if (item.list_status == 123) {
                            item.name == 'Completed'
                        }
                        return Object.assign(item)
                    })
                }
            } else {
                return statuses.filter(item => item.name != 'Completed')
            }
        },
        asListStatusesNewInProcessAndValidationPending: function() {
            const statusGroup = this.statusGroupList.find(item => item.code == 'gateway_as_list_status')
            // console.log('statusGroup', statusGroup)
            var statuses = []
            if (statusGroup) {
                statusGroup.statuses.map(item => {
                    if (item.code == 'as_list_status_new' || item.code == 'as_list_status_in_process' || item.code == 'as_list_status_completed' || item.code == 'as_list_status_hold' || item.code == 'as_list_status_rejected' || item.code == 'as_list_status_adjusted_manually') {

                        const data = Object.assign({}, item, JSON.parse(item.data))
                        statuses.push(data)
                    }
                })
            }

            return statuses

        },
        asListStatusesWithoutInProcess: function() {
            const statusGroup = this.statusGroupList.find(item => item.code == 'gateway_as_list_status')
            // console.log('statusGroup', statusGroup)
            var statuses = []
            if (statusGroup) {
                statusGroup.statuses.map(item => {
                    if (item.code == 'as_list_status_new' || item.code == 'as_list_status_hold' || item.code == 'as_list_status_rejected' || item.code == 'as_list_status_adjusted_manually') {
                        const data = Object.assign({}, item, JSON.parse(item.data))
                        statuses.push(data)
                    }
                })
            }

            return statuses

        },
        uniCourseTypeStatuses: function() {
            const statusGroup = this.statusGroupList.find(item => item.code == 'uni_course_statuses')
            if (statusGroup) {
                return statusGroup.statuses.map(item => {
                        const myData = {
                            label: item.name,
                        }
                        return Object.assign({}, item, myData, JSON.parse(item.data))
                    })
            } else {
                return []
            }
        }
    },
    created: function(){

        this.setup_urls();

        this.submitted_list_init_data();

        this.gateway_count_student_by_statuses();
        this.getAgentStudentListCodeByListId();
        this.getAgentStudentListVisitorList();
        this.getCourseLevelList();
        this.getStatusesByGroup();
        this.getProgrammeList();
        this.clearAllStudentBatchCheckedValue();

    },
    mounted: async function() {
        feather.replace();
        this.getInternationListData()
        const countries = await this.countries()
        this.countryList = countries.map(item => {
            return {
                id: item.id,
                label: item.name
            }
        });

        this.get_fo_review_reason();
        this.getStudentListOfTopUpCommissionData()
        this.gen_download_url();
        this.gen_topup_commission_download_url();
        // this.$refs.student_remarks_component.getStudentRemarksListData()
        // this.showAgentStudentActiviyLog()
    }
}
</script>
<style>
.bs-stepper .bs-stepper-content {
    padding: 0rem 0rem !important;
}
.card {
    margin-bottom: 0rem!important;
}
#dropdown_button{
    font-size: 10px !important;
}

.multiple-avatars{
    display: inline;
    margin-right: -4px;
    /* border: 1px solid #777; */
    border-radius: 50%;
    padding: 2px;
    padding-bottom: 4px;
    background-color: #ddd;
}

.domicile_icon {
    font-size: 16px;
    right: -5px;
    top: -4px;
}

.overlap_avatar {
    margin-left: -10px;
}
.text-primary {
    color: rgb(4 126 175) !important;
}
.list-status {
    padding: 18px !important;
    background: #fff6e5;
}
.bg-extra-light-danger {
    padding: 18px !important;
    background: #ffe5e5;
}
</style>
