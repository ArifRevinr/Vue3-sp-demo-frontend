<template>
<section class="wait_me_list_data">

    <div v-if="auth_user">
        <div v-if="permission_check('international_office')">
            <div class="bg-light-gray mb-1 border-radius-10" v-show="flag.show_filter">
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
                            <input type="text" v-model="search.ucas_id" class="form-control" id="ucas_id" placeholder="UCAS ID">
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

                        <!-- <div class="col-md-2">
                            <treeselect v-model="search.course_type_id" :options="uniCourseTypeStatuses" id="course_type_id" placeholder="Select Course Type" autocomplete="off"/>
                        </div> -->
                       
                        <!-- <div class="col-md-2">
                            <div class="form-row">
                                <div class="col-md-6">
                                    <button class="btn btn-primary btn-block" @click="searchData()">Search</button>
                                </div>
                                <div class="col-md-6">
                                    <button class="btn btn-outline-danger btn-block" @click="ClearSearchData()">Clear</button>
                                </div>
                            </div>
                        </div> -->
                        <div class="col-md-2">
                            <treeselect v-model="search.country_id" :options="countryList" id="country_id" placeholder="Select Country" autocomplete="off"/>
                        </div>
                    </div>
                    <div class="row mt-1">
                        <div class="col-md-10"></div>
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
                        <!-- <span style="border-left: 1px solid rgba(0,0,0,.2); height: 25px;"></span>
                        <div class="col-md-2">
                            <div class="d-flex">
                                <div class="avatar-wrapper align-center"  v-if="agentListInfo.io_supervisor">
                                    <div class="avatar bg-light-primary mr-1">
                                        <small class="avatar-content" v-html="avatarText(agentListInfo.io_supervisor.name)" v-tooltip="agentListInfo.io_supervisor.name"></small>
                                    </div>
                                </div>
                                <div @click="addIoSupervisor(agentListInfo)" v-if="!agentListInfo.io_supervisor" class="avatar-wrapper align-center">
                                    <div class="avatar bg-light-warning mr-1">
                                        <small class="avatar-content">
                                            <user-plus-icon size="1.5x" class="custom-class"></user-plus-icon>
                                        </small>
                                    </div>
                                </div>
                            </div>

                        </div> -->
                        <!-- <span style="border-left: 1px solid rgba(0,0,0,.2); height: 70px;"></span> -->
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
                        <!-- <span style="border-left: 1px solid rgba(0,0,0,.2); height: 70px;"></span> -->
                        <!-- <div class="col-md-6" style="margin-top: -24px;">
                            <span class="ml-1" v-if="agentListInfo.io_supervisor">
                                <treeselect v-model="agentListInfo.io_status" @select="io_status_updated(agentListInfo)" :options="student_io_statuses_treeselect" placeholder="Select Status" id="io_status" autocomplete="off"/>
                            </span>
                        </div>   -->
                        <!-- <div class="col-md-4">
                            <div>
                                <treeselect v-model="agentListInfo.io_supervisor_id" :options="userTreeselect" placeholder="Select supervisor" id="io_supervisor" autocomplete="off"/>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <button @click="addIoSupervisor(agentListInfo)" type="button" class="btn btn-outline-success waves-effect">Assign List</button>
                        </div> -->

                        <!-- <h6 class="ml-1 mt-25">
                            <div class="d-inline" v-for="(item, index) in asVisitorListInfo" :key="index">
                                <div class="avatar bg-light-primary mr-25" :class="index > 0 ? 'overlap_avatar' : ''" v-if="item.visitor">
                                    <small class="avatar-content" v-html="avatarText(item.visitor.name)" v-tooltip="item.visitor.name"></small>
                                </div>
                            </div>
                        </h6> -->

                    </div>
                    <div class="col-md-6 text-right">
                        <div class="row">

                            <!-- <div class="col-md-7 m-0 box-shadow-inset border-radius-10 list-status d-flex flex-row-reverse justify-content-between" v-if="agentStudentListItem.list_status_info && (agentStudentListItem.list_status_info.code == 'as_list_status_completed')"> -->
                                <div class="col-md-7 m-0 box-shadow-inset border-radius-10 list-status d-flex flex-row-reverse justify-content-between"
                            v-if="isSuperAdmin && cn(agentListInfo, 'list_status_info.code', null) && (agentListInfo.list_status_info.code == 'as_list_status_hold' || agentListInfo.list_status_info.code == 'as_list_status_completed' || agentListInfo.list_status_info.code == 'as_list_status_notified_agent' || agentListInfo.list_status_info.code == 'as_list_status_po_issued')">

                                <!-- <div>
                                    <span class="badge badge-success badge-pill font-size-13 p-75" v-if="agentStudentListItem.notify_agent">Notified Agent</span>
                                    <button class="btn btn-primary" v-else @click="notifyAgent()">Notify Agent</button>
                                </div>  -->

                                <div>
                                    <span class="mr-1 font-weight-bolder">Claim Status</span>

                                    <!-- v-if="agentListInfo.intake_id > 4" -->
                                    <b-dropdown size="md"
                                        style="min-width: 120px !important"
                                        :variant="as_list_status_color()"
                                        :class="agentListInfo.list_status_remark && agentListInfo.list_status_remark.remarks ? '' : 'mr-1'">
                                        <template #button-content>
                                            <small style="font-weight: 700" v-html="as_list_status_name()"></small>
                                        </template>

                                        <b-dropdown-item v-for="dropdown in filter_selected_list_status(asListStatuses)" href="javascript:void(0)"  @click="asListStatusUpdate(dropdown)" :key="dropdown.id">
                                            <small :class="'text-' + dropdown.color" v-html="dropdown.name"></small>
                                        </b-dropdown-item>

                                        <!-- <template v-for="dropdown in asListStatuses">
                                            <b-dropdown-item v-if="(dropdown.code!=agentListInfo.list_status_info.code)" href="javascript:void(0)"  @click="asListStatusUpdate(dropdown)" :key="dropdown.id">
                                                <small :class="'text-' + dropdown.color" v-html="dropdown.name"></small>
                                            </b-dropdown-item>
                                        </template> -->

                                    </b-dropdown>

                                    <!-- <template v-else>
                                        <span class="badge badge-success badge-pill font-size-13 p-75">Notified Agent</span>
                                    </template> -->

                                    <!-- <template v-else>
                                        <span class="badge badge-success badge-pill font-size-13 p-75">Notified Agent</span>
                                        <span class="badge badge-success badge-pill font-size-13 p-75" v-if="agentStudentListItem.notify_agent">Notified Agent</span>
                                        <b-dropdown size="md"
                                            v-else
                                            style="min-width: 120px !important"
                                            :variant="as_list_status_color()"
                                            :class="agentListInfo.list_status_remark && agentListInfo.list_status_remark.remarks ? '' : 'mr-1'">
                                            <template #button-content>
                                                <small style="font-weight: 700" v-html="as_list_status_name()"></small>
                                            </template>

                                            <b-dropdown-item v-for="dropdown in asListStatuses" href="javascript:void(0)"  @click="asListStatusUpdate(dropdown)" :key="dropdown.id">
                                                <small :class="'text-' + dropdown.color" v-html="dropdown.name"></small>
                                            </b-dropdown-item>
                                        </b-dropdown>
                                    </template> -->


                                </div>

                                <!-- <i :class="'fa fa-info-circle ml-25 mr-1 text-' + as_list_status_color()" v-if="agentListInfo.list_status_remark && agentListInfo.list_status_remark.remarks" v-tooltip="'Remarks: ' + agentListInfo.list_status_remark.remarks + '<br/>' + 'Remarks Date: ' + getRemarksDate(agentListInfo.list_status_remark.remarks_date)"></i> -->

                            </div>

                            <div class="col-md-5 p-0 ml-0">
                                <i v-if="info.review_reason" class="fa fa-info-circle text-warning fa-lg mr-1" aria-hidden="true" v-tooltip="'Review Reason: '+info.review_reason"></i>

                                <a download :href="info.download_url" class="btn btn-primary waves-effect mr-1"><i data-feather='download'></i> Download</a>
                                <button type="button" @click="toggle_filter()" class="btn btn-secondary waves-effect waves-float waves-light"><i data-feather='filter'></i></button>
                            </div>
                        </div>
                                <!-- <i :class="'fa fa-info-circle ml-25 mr-1 text-' + as_list_status_color()" v-if="agentListInfo.list_status_remark && agentListInfo.list_status_remark.remarks" v-tooltip="'Remarks Date: ' + agentListInfo.list_status_remark.remarks_date"></i> -->
                            <!-- <span v-if="disabled == true" class="badge badge-pill badge-light-success font-size-15 p-75 mr-1">
                                Completed
                                <i class="fa fa-check ml-1 text-success"></i>
                            </span> -->
                            <!-- <button v-if="completeButtonShow && disabled != true" :class="disabled == true ? 'btn btn-success waves-effect waves-light mr-1' : 'btn btn-info waves-effect waves-light mr-1'" v-on:click="submit_to_finance_office()">
                                <i class="fa fa-paper-plane-o" aria-hidden="true"></i>
                                <span> Mark as Complete</span>
                            </button> -->
                            <!-- <button @click="io_status_updated(agentListInfo)" type="button" class="btn btn-outline-success waves-effect" style="margin-left: 4%;">Save </button> -->

                    </div>
                </div>
            </div>

            <div class="card">

                <div class="form-row">
                    <div class="col-md-6 pl-2 pb-50 mb-0 d-flex align-items-end">
                        <small @click="getStatusWiseListData('')" class="cursor-pointer badge badge-pill badge-light-primary mr-1" v-html="'Total - ' + agentListStudentCount.total_students"></small>

                        <b v-if="agentStudentListData && agentStudentListData.length && totalCommissionAmount == 0" v-html="'Total Commission: 0'"></b>
                        <b v-if="agentStudentListData && agentStudentListData.length && totalCommissionAmount > 0" v-html="'Total Commission: £ ' + float2(totalCommissionAmount)"></b>
                        
                    </div>
                    <div class="col-md-6 text-right">
                        <b-dropdown v-if="agentStudentListData && agentStudentListData.find(data => data.batch_checked == true)" size="sm" id="dropdown_button" variant="outline-primary" class="mb-1">
                            <template #button-content>
                                <small style="font-size: 14px; font-weight: 700" v-html="'Select IO.STATUS For Selected Students'"></small>
                            </template>
                            <b-dropdown-item href="javascript:void(0)" v-for="dropdown in studentIoStatuses" v-on:click="selectedStudentsIoStatusUpdate(dropdown, agentListInfo.id)" :key="dropdown.id">
                                <small :class="'text-' + dropdown.color" v-html="dropdown.name"></small>
                            </b-dropdown-item>
                        </b-dropdown>

                        <b-dropdown id="dropdown-dropleft" dropleft size="sm" variant="link" class="text-dark" toggle-class="text-decoration-none" no-caret>
                            <template #button-content>
                                <span class="btn btn-primary btn-sm waves-effect font-size-14"><i class="fa fa-plus-circle" aria-hidden="true"></i> Activities</span>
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

                <div class="card table-responsive p-0">
                    <table class="table">
                        <thead class="thead-light">
                            <tr>
                                <th class="px-50 text-center">#</th>
                                <th class="px-1" width="22%">
                                    Student Details
                                    <i v-if="studentNameAsc == 'student_unsort'" @click="getStatusWiseListData('student_unsort')" class="fa fa-sort cursor-pointer"></i>
                                    <i v-if="studentNameAsc == 'student_name'" @click="getStatusWiseListData('student_name')" class="fa fa-sort-asc cursor-pointer"></i>
                                    <i v-if="studentNameAsc == 'student_name_desc'" @click="getStatusWiseListData('student_name_desc')" class="fa fa-sort-desc cursor-pointer"></i>
                                </th>
                                <th class="px-1" width="30%">
                                    COURSE Details
                                </th>
                                <th width="8%" class="text-center px-1">Start Date</th>
                                <th width="7%" class="text-right px-1">Fees</th>
                                <th width="7%" class="text-right px-1">Commission</th>
                                <th width="5%" class="text-right px-1">Remarks</th>
                                <th class="px-1 text-right" width="12%">PREVIOUSLY CLAIMED</th>
                                <th class="px-1 text-right" width="10%">PAYABLE NOW</th>
                            </tr>
                        </thead>
                        <tbody v-if="agentStudentListData && agentStudentListData.length > 0">
                            <template v-for="(item, index) in agentStudentListData" :key="index">
                                <!-- <tr :key="index" :class="showDomicile(item) ? 'bg-light-orange' : ''"> -->
                                <!-- <tr :key="index" :class="checkNotInTerritory(item)"> -->
                                <tr>
                                    <td class="px-50 text-center">
                                        <span  v-html="index + pagination.slOffset"></span>
                                    </td>
                                    <td class="px-1">
                                        <div class="d-flex justify-content-left align-items-center cursor-pointer">
                                            <!-- <div class="avatar-wrapper">
                                                <div class="avatar mr-1">
                                                    <b-avatar variant="primary" :text="avatarText(item.student_name)"></b-avatar>
                                                </div>
                                            </div> -->
                                            <div class="avatar-wrapper">
                                                <div class="avatar mr-1 position-relative" v-tooltip="cn(item, 'country.name', '')">
                                                <!-- <i v-if="item.recruitment_market_type" v-tooltip="'Not in Recruitment Territory'" class="fa fa-exclamation-triangle text-warning position-absolute top-0 start-100 translate-middle domicile_icon"></i> -->
                                                    <img v-if="item.country" :src="item.flag_url" height="32" width="32">
                                                </div>
                                            </div>
                                            <!-- <span v-if="showDomicile(item)" v-tooltip="'Not in Recruitment Territory'" class="text-danger font-weight-bold p-50 mr-1" v-html="'!'"></span> -->
                                            <div class="d-flex flex-column">
                                                <div class="text-dark">
                                                    <span class="font-weight-bold" style="font-size: 12px" v-html="item.student_name">
                                                    </span>
                                                </div>
                                                <small class="text-truncate align-middle cursor-pointer">
                                                    <span style="font-size: 100%" class="badge badge-pill badge-light-primary font-size-10" v-tooltip="'Student ID'">
                                                        <strong v-html="item.uni_ref_no"></strong>
                                                    </span>
                                                     <span v-if="item.ucas_id" style="font-size: 100%" class="badge badge-pill badge-light-secondary font-size-10" v-tooltip="'Ucas ID'">
                                                        <strong v-html="item.ucas_id"></strong>
                                                    </span>
                                                    <span v-if="cn(item, 'agent_branch.branch_banner_code')" class="agent-branch badge badge-pill badge-light-warning ml-25" v-tooltip="'Branch: '+ item.agent_branch.branch_name">
                                                        {{ item.agent_branch.branch_banner_code }}
                                                    </span>
                                                </small>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-1">
                                        <!-- <span v-if="item.programme_name" class="align-middle cursor-pointer d-block" style="font-size: 13px">
                                            <span v-tooltip="item.programme_name" v-html="limit_str(item.programme_name, 55)"></span>
                                        </span>

                                        <small class="badge badge-pill badge-light-blue font-size-10" v-html="cn(item, 'course_level.name', '')" v-tooltip="'Course Level'"></small>
                                        <small class="badge badge-pill badge-light-warning font-size-10 ml-50"
                                            v-if="cn(item, 'programme.course_type.code', '') == 'uni_course_type_medicine' || cn(item, 'programme.course_type.code', '') == 'uni_course_type_aviation' || cn(item, 'programme.course_type.code', '') == 'uni_course_type_distance_learning'"
                                            v-html="cn(item, 'programme.course_type.name', '')" v-tooltip="'Course Type'">
                                            </small>
                                        <span class="badge badge-pill badge-light-warning font-size-10 ml-50" v-if="item.is_partner && item.partner_institute" v-html="item.partner_institute.short_name" v-tooltip="item.partner_institute.name"></span>
                                        <span class="badge badge-pill badge-light-warning font-size-10 ml-50" v-if="item.is_presessional" v-html="'Pre Sessional'" v-tooltip="'Pre Sessional'"></span> -->

                                        <span v-if="item.programme" class="align-middle cursor-pointer d-block" style="font-size: 13px">
                                            <span v-tooltip="item.programme.name" v-html="limit_str(item.programme.name, 55)"></span>
                                        </span>

                                        <!-- <small class="emp_post text-muted d-block" v-html="cn(item, 'course_level.name', '-')"></small> -->
                                        <small class="badge badge-pill badge-light-blue font-size-10" v-html="cn(item, 'course_level.name', '')" v-tooltip="'Course Level'"></small>
                                        <small class="badge badge-pill badge-light-warning font-size-10 ml-50"
                                            v-if="cn(item, 'programme.course_type.code', '') == 'uni_course_type_medicine' || cn(item, 'programme.course_type.code', '') == 'uni_course_type_aviation' || cn(item, 'programme.course_type.code', '') == 'uni_course_type_distance_learning'"
                                            v-html="cn(item, 'programme.course_type.name', '')" v-tooltip="'Course Type'">
                                            </small>

                                        <!-- <span class="badge badge-pill badge-lemon font-size-10 ml-50" v-if="item.is_partner && item.partner_institute" v-html="item.partner_institute.short_name" v-tooltip="item.partner_institute.name"></span> -->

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

                                        <span class="badge badge-pill badge-light-danger font-size-10 ml-50" v-if="show_commission_type_badge(item) && item.uclan_commission_type=='retake'" v-html="humanize(item.uclan_commission_type)" v-tooltip="humanize(item.uclan_commission_type)"></span>

                                        <span class="badge badge-pill badge-purple font-size-10 ml-50" v-else-if="show_commission_type_badge(item) && item.uclan_commission_type=='returning'" v-html="humanize(item.uclan_commission_type)" v-tooltip="humanize(item.uclan_commission_type)"></span>

                                        <!-- <span class="badge badge-pill badge-light-info font-size-10 ml-50" v-else-if="show_commission_type_badge(item)" v-html="humanize(item.uclan_commission_type)" v-tooltip="humanize(item.uclan_commission_type)"></span> -->

                                        <span class="badge badge-pill badge-light-info font-size-10 ml-50" v-if="item.comm_calculated_on" v-html="humanize(item.comm_calculated_on)" v-tooltip="'Commission Calculated On'"></span>

                                        <span class="badge badge-pill badge-light-primary font-size-10 ml-50" v-if="cn(item, 'partner_college.name', null)" v-html="item.partner_college.name"></span>

                                        <!-- <span v-if="item.ncuk_agent" class="badge badge-pill font-size-10 ml-50" style="color: #073B3A; background-color: rgba(7, 59, 58, .2);">
                                            NCUK Centre
                                        </span> -->

                                        <!-- End of commission type related badges -->
                                    </td>
                                    <td class="px-1 text-center">
                                        <small class="text-truncate align-middle" v-if="item.intake" v-html="item.intake.name"></small><br>
                                    </td>

                                    <td class="px-1">
                                        <small class="text-truncate align-middle float-right" v-html="'£ ' + float2(item.tuition_fee)"></small><br>
                                        <small
                                            v-if="item.comm_tuition_fee > 0 && item.tuition_fee!=item.comm_tuition_fee"
                                            class="text-truncate align-middle float-right" v-html="'£ ' + float2(item.comm_tuition_fee)"
                                        ></small>
                                    </td>
                                    <!-- <td class="px-1">
                                        <small class="text-truncate align-middle float-right" v-html="'£ ' + float2(item.commission_amount)"></small><br>
                                        <small v-if="item.uclan_commission_type != 'medicine'" class="emp_post text-muted text-truncate align-middle float-right" v-html="float2(item.current_commission_rate)+'%'"></small>
                                        <span class="badge badge-light-primary font-size-10 float-right" v-if="item.uclan_commission_type == 'medicine'">Flat</span>
                                    </td> -->
                                    <td class="px-1">

                                        <!-- <small class="text-truncate align-middle float-right" v-html="'£ ' + float2(item.commission_amount)"></small><br>
                                        <small class="emp_post text-truncate align-middle float-right" v-if="!item.uclan_commission_type" v-html="float2(item.current_commission_rate)+'%'"></small>
                                        <small class="emp_post text-truncate align-middle float-right" v-if="item.commission_amount_type == 'percentage' || item.uclan_commission_type == 'regular'" v-html="float2(item.current_commission_rate)+'%'"></small>
                                        <span class="badge badge-light-primary font-size-10 float-right" v-if="item.commission_amount_type && item.commission_amount_type=='no_commission' && item.uclan_commission_type=='aviation'">No Comm</span>
                                        <span class="badge badge-light-primary font-size-10 float-right" v-if="item.commission_amount_type == 'no_commission'">N/A</span>
                                        <span class="badge badge-light-primary font-size-10 float-right" v-if="item.commission_amount_type == 'amount'">Flat</span> -->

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
                                            <span
                                                class="badge badge-light-primary font-size-10 float-right"
                                                v-if="item.commission_amount_type && item.commission_amount_type=='amount'"
                                            >Flat</span>
                                        </div>
                                        
                                    </td>
                                    <td class="remarks text-center">
                                        <i v-if="item.enquiry_detail" class="fa fa-sticky-note ml-25 text-info hand" v-on:click="show_enquiry_details(item)"></i>
                                    </td>
                                    <td class="px-1">
                                        <small class="text-truncate align-middle float-right" v-if="item.previously_paid_commission" v-html="'£ ' + float2(item.previously_paid_commission)"></small>
                                        <small class="text-truncate align-middle float-right" v-else v-html="'-'"></small>
                                        <!-- <small class="emp_post text-muted text-truncate align-middle float-right" v-html="float2(item.previously_rate)+'%'"></small> -->
                                    </td>
                                    <td class="px-1">
                                        <small class="text-truncate align-middle float-right" v-html="'£ ' + float2(item.payable_commission)"></small><br>
                                    </td>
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
                                        <label for="edit_intake_name"><b>First/Given Name</b> <span class="text-danger">*</span></label>
                                        <input :disabled="disabled" type="text" v-model="editItem.first_name" class="form-control" id="edit_intake_name" placeholder="Enter intake name">
                                    </div>
                                </div>
                                <div class="col-12">
                                    <div class="form-group">
                                        <label for="edit_intake_name"><b>Last/Family Name</b> <span class="text-danger">*</span></label>
                                        <input :disabled="disabled" type="text" v-model="editItem.last_name" class="form-control" id="edit_intake_name" placeholder="Enter intake name">
                                    </div>
                                </div>
                                <!-- <div class="col-12">
                                    <div class="form-group">
                                        <label for="edit_end_date"><b>Date of Birth</b> <span class="text-danger">*</span></label>
                                            <flat-pickr
                                                :disabled="disabled"
                                                id="edit_end_date"
                                                v-model="editItem.dob"
                                                :config="configs.flatpickr"
                                                class="form-control"
                                                placeholder="Select end date"/>
                                    </div>
                                </div> -->

                                <div class="col-12">
                                    <div class="form-group">
                                        <label for="course_level_id"><b>Course Level</b> <span class="text-danger">*</span></label>
                                        <treeselect :disabled="disabled" v-model="editItem.course_level_id" :options="courseLevelList" placeholder="Select Course level" id="course_level_id" autocomplete="off"/>
                                    </div>
                                </div>
                                <div class="col-12">
                                    <div class="form-group">
                                        <label for="course_level_id"><b>Programme</b> <span class="text-danger"></span></label>
                                        <treeselect :disabled="disabled" v-model="editItem.programme_id" :options="programmeList" placeholder="Select programme" id="programme_id" autocomplete="off"/>
                                    </div>
                                </div>
                                <!-- <div class="col-12">
                                    <div class="form-group">
                                        <label for="subject"><b>Course Title</b> <span class="text-danger">*</span></label>
                                        <input :disabled="disabled" type="text" v-model="editItem.subject" class="form-control" id="subject" placeholder="Enter course title">
                                    </div>
                                </div> -->
                                <div class="col-12">
                                    <div class="form-group">
                                        <label for="tuition_fee"><b>Tuition Fee</b> <span class="text-danger">*</span></label>
                                        <input :disabled="disabled" type="text" v-model="editItem.tuition_fee" class="form-control" id="tuition_fee" placeholder="Enter tuition fee">
                                    </div>
                                </div>
                                <!-- <div class="col-12">
                                    <div class="form-group">
                                        <label for="scholarship"><b>Scholarship</b> <span class="text-danger">*</span></label>
                                        <input :disabled="disabled" type="text" v-model="editItem.scholarship" class="form-control" id="scholarship" placeholder="Enter scholarship">
                                    </div>
                                </div>
                                <div class="col-12">
                                    <div class="form-group">
                                        <label for="commissionable_tuition_fee"><b>Commissionable Tuition Fee</b> <span class="text-danger">*</span></label>
                                        <input type="text" v-model="commissionable_tuition_fee_calculate" disabled class="form-control" id="commissionable_tuition_fee" placeholder="Enter commissionable tuition fee">
                                    </div>
                                </div> -->
                                <div class="col-12" v-if="editItem.io_status && editItem.io_status_code == 'student_io_status_completed'">
                                    <div class="form-group">
                                        <label for="commission_percentage"><b>Commission Percentage (%)</b> <span class="text-danger">*</span></label>
                                        <input type="text" v-model="editItem.commission_percentage" class="form-control" id="commission_percentage" placeholder="Enter commission percentage">
                                        <!-- <input type="text" v-model="editItem.uni_comm_percentage" class="form-control" id="commission_percentage" placeholder="Enter commission percentage"> -->
                                    </div>
                                </div>
                                <div class="col-12" v-if="editItem.io_status && editItem.io_status_code == 'student_io_status_completed'">
                                    <div class="form-group">
                                        <label for="commission"><b>Commission</b> <span class="text-danger">*</span></label>
                                        <input type="text" v-model="commission_calculate" disabled class="form-control" id="commission" placeholder="Enter commission">
                                    </div>
                                </div>
                                <!-- <div v-if="editItem.recruitment_market_type" class="col-12 form-group">
                                    <b-form-checkbox
                                        id="domicile"
                                        v-model="editItem.domicile"
                                        name="domicile"
                                        >
                                        <b>Domicile</b>
                                    </b-form-checkbox>
                                </div> -->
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

        </div>
        <div v-else>
            <div class="card">
                <div class="row">
                    <div class="col-md-12 text-center">
                        <h4 class="text-danger p-5">You are not authorized on this page</h4>
                    </div>
                </div>
            </div>
        </div>
    </div>

</section>
</template>

<script>
import feather from 'feather-icons';
// import { BPagination, BAvatar, BDropdown, BDropdownItem } from 'bootstrap-vue'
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
    name: 'ConfirmedIRStudentList',
    metaInfo: {
        titleTemplate:' %s | Confirmed StudentList'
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
                user_types:[]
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
            },
            // agentStudentListItem: {},
            flag: {
                show_agent_form:false,
                show_list_comment_form: false,
                show_edit_modal_form: false,
                show_enquirey_modal_form:false,
                show_modal_agent_student_list_activity_log: false,
                show_modal_agent_student_activity_log: false,
                show_filter: false,
            },
            disabled: false,
            completeButtonShow: true,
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
            showEnquiry:{},
            approvalStudentIds: [],
            info:{
                intake:{
                    name: ''
                },
                download_url:'#',
                topup_commission_download_url:'#',
                review_reason:''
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
                course_type_id: null,
                country_id: null,
                uni_ref_no: '',
                first_name: '',
                last_name: '',
                start_date: '',
                submission_status_id: null,
                funding_source: null,
                intake_id: null,
                list_id: null,
                verification_status: null,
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
        };
    },
    methods:{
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
        getCommissionAmount: function (item) {
            return this.float2((item.tuition_fee * item.topup_commission_data.current_commission)/100)
        },
        getPayableCommission: function (item) {
            const currentCommissionAmount = this.float2((item.tuition_fee * item.topup_commission_data.current_commission)/100)
            return (parseFloat(currentCommissionAmount) - parseFloat(item.commission))
        },
        notAccessForAccountManager: function () {
            if (this.cn(this.$store.state, 'site.auth_user', null)) {
                if (this.cn(this.$store.state, 'site.auth_user.user_role.role.role_code', null) == 'system_admin' || this.cn(this.$store.state, 'site.auth_user.user_role.role.role_code', null) == 'super_admin') {
                 return true
                } else if (this.cn(this.$store.state, 'site.auth_user.user_role.role.role_code', null) == 'account_manager') {
                    return false
                } else {
                    return false
                }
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
            //     var res = await jq.get(ref.url('api/v1/uclan/ajax/get_agent_wise_student_list_code'), params);
            //     this.agentStudentListItem = res.data.item

            // } catch (err) {
            //     ref.alert(ref.err_msg(err), 'error');
            // }
        },
        getUniversityUsers: async function(){

            var ref=this;
            var jq=ref.jq();
            try {
                var res = await jq.get(ref.url('api/v1/university/ajax/get_users_by_institute'));

                this.userTreeselectList = res.data.list.map(item => {
                    return {
                        id: item.id,
                        label: item.name,
                    }
                })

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
            if(!this.permission_check('student_edit') && !this.notAccessForAccountManager()) {
                return;
            }

            if(this.listStatusCompleted || !this.notAccessForAccountManager()) {
                return false;
            }
            // if (!this.disabled) {
                // console.log(item);
                this.editItem = JSON.parse(JSON.stringify(item))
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
            this.getConfirmredStudentListData()
        },
        setActive: function (menuItem) {
            this.activeItem = menuItem // no need for Vue.set()
        },
        isActive: function (menuItem) {
            return this.activeItem === menuItem
        },
        agent_status: function(row){

            var ref=this;
            return ref.dropdownList.agent_statuses.find(each=>{
                return each.id==row.status;
            });

        },
        gotoBulkVerficationUploadPage: function () {
            this.$router.push({ name: 'BulkVerficationUpload', params: { id: this.$route.params.intake_id } })
        },
        goto_agent_wise_bulk_students: function () {
            this.$router.push({ name: 'AgencyWiseBulkStudent', params: { hash: this.hash_id(this.list_id) } })
        },
        getConfirmredStudentListData: async function(){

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
                        var response = await jq.get(ref.url('api/v1/uclan/ajax/get_agent_info_by_list_id'), params);
                        this.agentListInfo = response.data.data
                        // this.agentListStudentCount = response.data
                        this.agentListInfo.list_id = response.data.data.id
                        if (this.agentListInfo.io_status) {
                            this.disabled = true
                        }

                        if (response.data.data.list_status_info && response.data.data.list_status_info.code == 'as_list_status_completed') {
                            this.listStatusCompleted = true
                        }
                        // console.log('this.listStatusCompleted', this.listStatusCompleted)

                    } catch (err) {
                        ref.alert(ref.err_msg(err), 'error');
                    }

                }
            }

            try {
                // console.log('list_id', list_id)
                const params = Object.assign({}, this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage, list_id: this.list_id })
                ref.wait_me('.wait_me_list_data');
                var res = await jq.get(ref.url('api/v1/uni/ajax/get_confirmed_student_list'), params);
                this.totalCommissionAmount = res.data.total_commission
                this.agentListStudentCount.total_students = res.data.total_students
                if (res.data.students) {
                    if (res.data.students.data && res.data.students.data.length) {
                        this.agentStudentListData = res.data.students.data.map(item => {
                            item.domicile = item.domicile == 1 ? true : false
                            item.approval_status = item.approval_status ? Object.assign({}, item.approval_status, JSON.parse(item.approval_status.data)) : ''
                            return Object.assign({}, item)
                        });
                    } else {
                        this.agentStudentListData = []
                    }
                } else {
                    this.agentStudentListData = []
                }

                // if (res.total) {
                //     this.totalAgentStudent = res.total
                // }
                this.paginationData(res.data.students);
                this.gen_download_url();

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_list_data', 'hide');
            }
        },
        as_list_status_name: function(){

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
        notifyAgent: function(){
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })

            let level = 'Put Remarks';
            let placeholder = 'This is an optional field';
            // let html_input = '<div class="form-group"><label for="usr">'+ level +':</label><input id="swal_input" type="text" class="form-control" placeholder="'+placeholder+'"></div>';
            let html_input = `Do you want to notify this list to Agent?<br/><br/><p style='text-align:justify'>Remember, once you submit the list to the Agent, you will not be able to back this list.</p>`;

            swalWithBootstrapButtons.fire({
                title: 'Notify Agent',
                html: html_input,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                // preConfirm: () => {
                //     return [
                //         document.getElementById('swal_input').value
                //     ]
                // }
                // reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {

                    // this.notifyAgentConfirm(result.value[0])
                    this.notifyAgentConfirm()

                }
            })
        },
        notifyAgentConfirm: async function(swal_input = null){
            var ref=this;
            var jq=ref.jq();

            try {
                const params = Object.assign({}, { swal_input: swal_input, list_id: this.list_id})
                ref.wait_me('.wait_me_list_data')
                var res = await jq.post(ref.url('api/v1/uclan/ajax/notify_agent_by_list_id'), params);
                // this.getAgentStudentListCodeByListId();
                // this.getConfirmredStudentListData();
                // swal("Notified", res.msg, "success")
                ref.$emit('updateAgentStudentList')

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_list_data', 'hide');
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
            // ref.info.download_url = ref.url('download/export_confirmed_students_list/'+hash_ids.encode(this.list_id, institute_id));
            this.search.auth_id = ref.store_auth_user.id
            // var qstr = new URLSearchParams(this.search).toString()
            ref.info.download_url = ref.url('download/export_confirmed_students_list/' + hash_ids.encode(institute_id));
            var search_query = jq.param(this.search)
            ref.info.download_url += '?' + search_query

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
        listStatuCheck: function (agentListInfo) {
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
        asListStatusUpdate: async function(dropdown){
            if(!this.permission_check('io_status_update')) {
                return;
            }

            var ref=this;
            var jq=ref.jq();

            /* if (dropdown.code == 'as_list_status_completed') {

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
            } */

            this.asListStatusUpdateAfterCheck(dropdown);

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
                title: 'Claim Status Update?',
                html: html_input,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                preConfirm: ()=>{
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
                this.getConfirmredStudentListData();
                swal("Status Update", res.msg, "success")
                ref.$emit('updateAgentStudentList')
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        filter_selected_list_status: function(statuses){

            let ref=this;

            let list_status=ref.cn(ref.agentListInfo, 'list_status', null);

            if(list_status){
                return statuses.filter(i=>i.id!=list_status);
            }else{
                return statuses;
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
        },
        io_statuses_treeselect: function() {
            // const filterData = this.studentIoStatuses.filter(item => item.code != 'student_io_status_on_hold')
            return this.studentIoStatuses.map(item => {
                return {
                    id: item.id,
                    label: item.name
                }
            })
        },
        agent_tagged_statuses_treeselect: function() {
            return this.agentTaggedStatuses.map(item => {
                return {
                    id: item.id,
                    label: item.name
                }
            })
        },
        student_enrollment_statuses_treeselect: function() {
            return this.studentEnrollStatuses.map(item => {
                return {
                    id: item.id,
                    label: item.name
                }
            })
        },        asListStatuses: function() {
            const listCode = this.cn(this.agentListInfo, 'list_status_info.code')
            const statusGroup = this.statusGroupList.find(item => item.code == 'gateway_as_list_status')
            // console.log('statusGroup', statusGroup)
            var statuses = []
            if (statusGroup) {
                console.log('statusGroup', statusGroup)
                statusGroup.statuses.map(item => {
                    if (item.code != 'as_list_status_new') {
                        if (listCode == 'as_list_status_hold') {
                            if (item.code == 'as_list_status_rejected' || item.code == 'as_list_status_adjusted_manually') {

                            } else {
                                if (item.code != 'as_list_status_in_process') {
                                    const data = Object.assign({}, item, JSON.parse(item.data))
                                    statuses.push(data)
                                }
                            }
                        } else if(listCode == 'as_list_status_completed') {
                            if (item.code == 'as_list_status_rejected' || item.code == 'as_list_status_adjusted_manually') {

                            } else {
                                if (item.code != 'as_list_status_in_process') {
                                    const data = Object.assign({}, item, JSON.parse(item.data))
                                    statuses.push(data)
                                }
                            }
                        } else {
                            if (item.code == 'as_list_status_notified_agent' || item.code == 'as_list_status_po_issued') {
                                const data = Object.assign({}, item, JSON.parse(item.data))
                                statuses.push(data)
                            }
                        }
                    }
                })
            }

            console.log('statuses ===', statuses)

            if (this.completeButtonShow) {
                return statuses
            } else {
                return statuses.filter(item => item.name != 'Completed')
            }
        },
        asListStatuses2: function() {
            const listCode = this.cn(this.agentListInfo, 'list_status_info.code')
            console.log('listCode', listCode)
            const statusGroup = this.statusGroupList.find(item => item.code == 'gateway_as_list_status')
            // console.log('statusGroup', statusGroup)
            var statuses = []
            if (statusGroup) {
                statusGroup.statuses.map(item => {
                    if (item.code != 'as_list_status_new') {
                        // const data = Object.assign({}, item, JSON.parse(item.data))
                        // statuses.push(data)
                        // if (this.agentListInfo && this.agentListInfo.list_status_info && this.agentListInfo.list_status_info.code == 'as_list_status_hold') {
                        //     if (item.code != 'as_list_status_completed') {
                        //         const data = Object.assign({}, item, JSON.parse(item.data))
                        //         statuses.push(data)
                        //     }
                        // } else {
                        //     if (item.code != 'as_list_status_hold') {
                        //         const data = Object.assign({}, item, JSON.parse(item.data))
                        //         statuses.push(data)
                        //     }
                        // }
                        if (listCode == 'as_list_status_hold') {
                            const data = Object.assign({}, item, JSON.parse(item.data))
                            statuses.push(data)
                        } else if(listCode == 'as_list_status_completed') {
                            // if (item.code != 'as_list_status_in_process' && item.code != 'as_list_status_hold') {
                            if (item.code != 'as_list_status_in_process') {
                                console.log('item.code', item.code)
                                const data = Object.assign({}, item, JSON.parse(item.data))
                                statuses.push(data)
                            }
                        } else {
                            if (item.code == 'as_list_status_notified_agent' || item.code == 'as_list_status_po_issued') {
                                const data = Object.assign({}, item, JSON.parse(item.data))
                                statuses.push(data)
                            }
                        }
                    }
                })
            }

            if (this.completeButtonShow) {
                return statuses
            } else {
                return statuses.filter(item => item.name != 'Completed')
            }
        },
        isSuperAdmin: function(){
            let user_role=this.cn(this.$store, 'state.site.auth_user.user_role.role.role_code', null);
            if(user_role=='super_admin'){
                return true;
            }else return false;
        }
    },
    created: function(){
        this.setup_urls();
        this.search.list_id = this.hash_id(this.$route.params.id, false)[0]
        this.search.intake_id = this.hash_id(this.$route.params.intake_id, false)[0]

        this.getAgentStudentListCodeByListId()
        this.getUniversityUsers();
        this.getCourseLevelList()
        this.getStatusesByGroup()
        this.getProgrammeList()
        this.clearAllStudentBatchCheckedValue()
    },
    mounted: async function() {
        feather.replace();
        this.getConfirmredStudentListData()
        const countries = await this.countries()
        this.countryList = countries.map(item => {
            return {
                id: item.id,
                label: item.name
            }
        });

        this.get_fo_review_reason();
        this.gen_download_url();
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
</style>
